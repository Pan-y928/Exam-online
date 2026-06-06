const SPREADSHEET_ID = ''
const BASE_HEADERS = ['Student Name', 'Login Time', 'Submitted At']

function doPost(e) {
  const lock = LockService.getScriptLock()

  try {
    lock.waitLock(10000)

    if (!e || !e.postData || !e.postData.contents) {
      return json_({
        ok: false,
        error: 'No POST body received.',
      })
    }

    const payload = JSON.parse(e.postData.contents)
    const payloadRows = Array.isArray(payload.rows) ? payload.rows : []

    if (payloadRows.length === 0) {
      return json_({
        ok: false,
        error: 'No question rows received.',
      })
    }

    const paperTitle = value_(payloadRows[0].paperTitle) || value_(payloadRows[0].paperId)
    const sheet = getResponseSheet_(paperTitle)
    const questionHeaders = payloadRows.map((row) => `Q${value_(row.questionNumber)}`)
    ensureHeaders_(sheet, questionHeaders)

    const rowValues = [
      value_(payload.studentName),
      value_(payload.loginTime),
      value_(payload.submittedAt),
      ...payloadRows.map((row) => value_(row.answerIds) || value_(row.answerText)),
    ]

    sheet.getRange(sheet.getLastRow() + 1, 1, 1, rowValues.length).setValues([rowValues])

    return json_({
      ok: true,
      sheetName: sheet.getName(),
      rowsWritten: 1,
      questionsWritten: payloadRows.length,
      studentName: payload.studentName,
      submittedAt: payload.submittedAt,
    })
  } catch (error) {
    return json_({
      ok: false,
      error: error && error.message ? error.message : String(error),
    })
  } finally {
    try {
      lock.releaseLock()
    } catch (error) {
      // Ignore lock release errors so Apps Script can still return JSON.
    }
  }
}

function doGet() {
  try {
    const spreadsheet = getSpreadsheet_()

    return json_({
      ok: true,
      message: 'Google Sheet endpoint is ready.',
      spreadsheetName: spreadsheet.getName(),
    })
  } catch (error) {
    return json_({
      ok: false,
      error: error && error.message ? error.message : String(error),
    })
  }
}

function getSpreadsheet_() {
  const spreadsheet = SPREADSHEET_ID
    ? SpreadsheetApp.openById(SPREADSHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet()

  if (!spreadsheet) {
    throw new Error(
      'No active spreadsheet found. Bind this script to a Google Sheet or set SPREADSHEET_ID.',
    )
  }

  return spreadsheet
}

function getResponseSheet_(paperTitle) {
  const spreadsheet = getSpreadsheet_()
  const sheetName = sanitizeSheetName_(paperTitle)

  return spreadsheet.getSheetByName(sheetName) || spreadsheet.insertSheet(sheetName)
}

function ensureHeaders_(sheet, questionHeaders) {
  const headers = BASE_HEADERS.concat(questionHeaders)
  const currentLastColumn = sheet.getLastColumn()
  const currentHeaders =
    currentLastColumn > 0
      ? sheet.getRange(1, 1, 1, currentLastColumn).getValues()[0]
      : []

  const needsHeaderUpdate = headers.some((header, index) => currentHeaders[index] !== header)

  if (needsHeaderUpdate) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers])
  }
}

function value_(value) {
  return value === undefined || value === null ? '' : value
}

function sanitizeSheetName_(name) {
  const safeName = String(name || 'Responses')
    .replace(/[\[\]\*\/\\\?\:]/g, '-')
    .trim()
    .slice(0, 100)

  return safeName || 'Responses'
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON,
  )
}
