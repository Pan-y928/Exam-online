import type { Paper } from './paperTypes'

export const examTitle = 'Y6 Selective Trial Test - Term 2 Week 1'

export const papers: Paper[] = [
  {
    id: 'writing',
    title: 'Writing Paper',
    durationMinutes: 20,
    description:
      'This paper asks you to write one extended response. Plan your idea, write clearly, and leave time to review.',
    instructions: [
      'Read the prompt carefully before you begin writing.',
      'Use paragraphs and check spelling, punctuation, and grammar.',
      'Submit only when you have reviewed your response.',
    ],
    questions: [
      {
        id: 'writing-1',
        type: 'writing',
        prompt:
          'Write a story about a time when a small decision led to a surprising result.',
        wordLimit: 'Aim for 250 to 400 words.',
      },
    ],
  },
  {
    id: 'mathematics',
    title: 'Mathematics Paper',
    durationMinutes: 10,
    description:
      'This paper contains multiple-choice mathematics questions. Choose the best answer for each question.',
    instructions: [
      'Use working paper if your teacher has provided it.',
      'Choose the best answer for each question.',
      'Keep an eye on the timer and leave time to review.',
    ],
    questions: [
      {
        id: 'maths-1',
        type: 'multiple-choice',
        prompt: 'What is 18 x 4?',
        options: [
          { id: 'a', label: '62' },
          { id: 'b', label: '72' },
          { id: 'c', label: '82' },
          { id: 'd', label: '92' },
        ],
      },
      {
        id: 'maths-2',
        type: 'multiple-choice',
        prompt: 'A rectangle has a length of 9 cm and a width of 6 cm. What is its area?',
        image: {
          src: '/sample-rectangle.svg',
          alt: 'A rectangle labelled 9 cm along the length and 6 cm along the width.',
          caption: 'Diagram not drawn to scale.',
        },
        options: [
          { id: 'a', label: '15 cm2' },
          { id: 'b', label: '30 cm2' },
          { id: 'c', label: '54 cm2' },
          { id: 'd', label: '60 cm2' },
        ],
      },
      {
        id: 'maths-3',
        type: 'multiple-choice',
        prompt: 'Which number completes the pattern? 3, 6, 12, 24, ___',
        options: [
          { id: 'a', label: '30' },
          { id: 'b', label: '36' },
          { id: 'c', label: '42' },
          { id: 'd', label: '48' },
        ],
      },
      {
        id: 'maths-5',
        type: 'multiple-choice',
        prompt: 'Which picture shows four triangles?',
        options: [
          {
            id: 'a',
            label: 'Picture A',
            image: {
              src: '/option-shape-a.svg',
              alt: 'Four small squares arranged in two rows.',
            },
          },
          {
            id: 'b',
            label: 'Picture B',
            image: {
              src: '/option-shape-b.svg',
              alt: 'Four circles arranged in two rows.',
            },
          },
          {
            id: 'c',
            label: 'Picture C',
            image: {
              src: '/option-shape-c.svg',
              alt: 'Four triangles arranged in two rows.',
            },
          },
          {
            id: 'd',
            label: 'Picture D',
            image: {
              src: '/option-shape-d.svg',
              alt: 'Four diamonds arranged in two rows.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'reading',
    title: 'Reading Paper',
    durationMinutes: 30,
    description:
      'This paper contains reading passages. Read each passage carefully and answer the questions that follow.',
    instructions: [
      'Read the passage on the left before answering the question.',
      'Choose the best answer from the options provided.',
      'You may move between questions while the paper is open.',
    ],
    passages: [
      {
        id: 'passage-1',
        title: 'The Hidden Garden',
        image: {
          src: '/sample-garden.svg',
          alt: 'A small hidden garden behind an old brick wall with a wooden door, herbs, and a fountain.',
          caption: 'The garden Maya discovers behind the old brick wall.',
        },
        text: 'Maya had walked past the old brick wall every afternoon, but she had never noticed the narrow wooden door until the day it stood slightly open. Inside was a garden that seemed to have been waiting for her. Silver leaves trembled in the breeze, a stone fountain whispered in the centre, and rows of herbs filled the air with sharp, clean smells. Maya stepped carefully along the path. On a bench lay a pair of gloves and a note that read: "A garden survives only when someone chooses to care for it." By sunset, Maya had pulled weeds from one flowerbed and watered the thirsty mint. When she returned the next day, the fountain was running clear.',
      },
      {
        id: 'passage-2',
        title: 'A Race Against Rain',
        text: 'The science fair was supposed to begin at noon, but by ten oclock dark clouds had crowded the sky. Leo and Priya looked at their model bridge, which stretched between two classroom chairs. It was made from craft sticks, string, and more patience than either of them had expected to need. Their teacher suggested moving the fair indoors, but the hall was already filled with music stands for the concert. Leo frowned, then noticed the covered walkway beside the library. Within minutes, the class was carrying tables under the roof. When the rain finally arrived, it drummed loudly overhead, but the bridge stayed dry and the fair opened on time.',
      },
      {
        id: 'passage-3',
        title: 'The Night Map',
        text: 'When the town lights went out, Amir thought the evening was ruined. His grandfather, however, carried two blankets into the backyard and pointed upward. Without the glow from streetlamps, the sky had become crowded with stars. Grandfather showed Amir how to find the Southern Cross, then drew an invisible line toward the horizon. "People used to read the sky the way we read maps," he said. Amir listened as the crickets grew louder. By the time the power returned, he was almost disappointed. The television blinked on inside, but Amir stayed outside a little longer, tracing the bright pattern again.',
      },
      {
        id: 'passage-4',
        title: 'The Weather Notebook',
        text: `At the edge of the harbour stood a weather station no larger than a garden shed. Every morning before school, Nari unlocked its blue door, checked the rain gauge, read the thermometer, and copied the wind direction into a notebook with a cracked green cover. The station had once belonged to her grandmother, who believed that careful notes could turn ordinary days into useful knowledge. Nari liked the routine, though most of her classmates thought weather was something that simply happened above their heads.

One Monday, the sky looked harmless: pale, bright, and almost empty. The official forecast on the radio promised a warm afternoon. Yet Nari noticed three small things that did not fit. The pressure needle had dropped more sharply than usual, the gulls were flying low over the water, and a warm wind was arriving from the north in quick, restless bursts. She wrote these details in the notebook, then compared them with a page her grandmother had marked years earlier. The old entry described the same pattern, followed by a sudden storm that had flooded the fish market before sunset.

At school, Nari told her teacher that the outdoor assembly might need to be moved inside. Her teacher smiled kindly but pointed toward the clear sky. Some students laughed when Nari explained the gulls and the pressure needle. During lunch, however, the wind strengthened. Paper napkins skittered across the courtyard. The flags above the office snapped so loudly that several students looked up from their games. By two oclock, a dark line of cloud had appeared beyond the harbour, low and flat like a lid sliding over the sea.

This time, the teacher listened. The assembly equipment was carried into the hall, and the younger students were brought inside early. Ten minutes later, rain struck the roof with such force that conversation became difficult. Water rushed along the gutters and spilled over the steps where the microphone stand had been placed only moments before. From a hallway window, Nari watched the courtyard disappear beneath silver sheets of rain. She did not feel triumphant. Mostly, she felt grateful for the notebook, for her grandmother, and for the quiet habit of noticing what others had missed.

When the storm passed, the principal asked Nari to help set up a small weather board near the library. Each day, students could record observations before comparing them with the forecast. On the first afternoon, only three students stopped to look. By the end of the week, there was a queue. Some wanted to check the pressure needle. Others wanted to draw clouds or report how the wind felt on the oval. Nari watched them argue cheerfully about whether the clouds were drifting or gathering, and she understood something her grandmother had known all along: observation was not just about predicting rain. It was a way of paying attention to the world before it had to shout.`,
      },
    ],
    questions: [
      {
        id: 'reading-1',
        type: 'reading',
        passageId: 'passage-1',
        prompt: 'Why had Maya probably never noticed the door before?',
        options: [
          { id: 'a', label: 'It had always been locked.' },
          { id: 'b', label: 'It was usually closed and easy to miss.' },
          { id: 'c', label: 'The wall had recently been built.' },
          { id: 'd', label: 'Maya had never walked along that street.' },
        ],
      },
      {
        id: 'reading-2',
        type: 'reading',
        passageId: 'passage-1',
        prompt: 'What does the note suggest Maya should do?',
        options: [
          { id: 'a', label: 'Leave the garden exactly as she found it.' },
          { id: 'b', label: 'Find the person who wrote the note.' },
          { id: 'c', label: 'Take responsibility for looking after the garden.' },
          { id: 'd', label: 'Close the door so nobody else enters.' },
        ],
      },
      {
        id: 'reading-3',
        type: 'reading',
        passageId: 'passage-1',
        prompt: 'Which detail best shows that Maya helped the garden?',
        options: [
          { id: 'a', label: 'She walked past the brick wall every afternoon.' },
          { id: 'b', label: 'She smelled the herbs in the rows.' },
          { id: 'c', label: 'She found gloves and a note on a bench.' },
          { id: 'd', label: 'She pulled weeds and watered the mint.' },
        ],
      },
      {
        id: 'reading-4',
        type: 'reading',
        passageId: 'passage-1',
        prompt: 'What is the main idea of the passage?',
        options: [
          { id: 'a', label: 'Unexpected discoveries can lead to responsibility.' },
          { id: 'b', label: 'Old gardens are always dangerous places.' },
          { id: 'c', label: 'Fountains need repairs after sunset.' },
          { id: 'd', label: 'Herbs grow best beside brick walls.' },
        ],
      },
      {
        id: 'reading-5',
        type: 'reading',
        passageId: 'passage-2',
        prompt: 'What problem do Leo and Priya face?',
        options: [
          { id: 'a', label: 'Their bridge breaks before the fair.' },
          { id: 'b', label: 'Rain threatens the outdoor science fair.' },
          { id: 'c', label: 'The concert has been cancelled.' },
          { id: 'd', label: 'They cannot find their classroom chairs.' },
        ],
      },
      {
        id: 'reading-6',
        type: 'reading',
        passageId: 'passage-2',
        prompt: 'Why cant the class use the hall?',
        options: [
          { id: 'a', label: 'It is being used for concert equipment.' },
          { id: 'b', label: 'It is too far from the library.' },
          { id: 'c', label: 'It has no tables.' },
          { id: 'd', label: 'It is already wet from the rain.' },
        ],
      },
      {
        id: 'reading-7',
        type: 'reading',
        passageId: 'passage-2',
        prompt: 'What does Leo notice that helps solve the problem?',
        options: [
          { id: 'a', label: 'A covered walkway beside the library.' },
          { id: 'b', label: 'A stronger set of craft sticks.' },
          { id: 'c', label: 'A dry classroom chair.' },
          { id: 'd', label: 'A music stand in the hall.' },
        ],
      },
      {
        id: 'reading-8',
        type: 'reading',
        passageId: 'passage-2',
        prompt: 'Which word best describes the class?',
        options: [
          { id: 'a', label: 'Careless' },
          { id: 'b', label: 'Flexible' },
          { id: 'c', label: 'Secretive' },
          { id: 'd', label: 'Impatient' },
        ],
      },
      {
        id: 'reading-9',
        type: 'reading',
        passageId: 'passage-3',
        prompt: 'Why does the sky become easier to see?',
        options: [
          { id: 'a', label: 'The moon becomes much brighter.' },
          { id: 'b', label: 'The town lights go out.' },
          { id: 'c', label: 'The clouds move away suddenly.' },
          { id: 'd', label: 'Amir uses a telescope.' },
        ],
      },
      {
        id: 'reading-10',
        type: 'reading',
        passageId: 'passage-3',
        prompt: 'What does Grandfather mean by reading the sky?',
        options: [
          { id: 'a', label: 'Using stars to understand direction.' },
          { id: 'b', label: 'Writing stories about the weather.' },
          { id: 'c', label: 'Turning on lights to see a map.' },
          { id: 'd', label: 'Counting crickets in the dark.' },
        ],
      },
      {
        id: 'reading-11',
        type: 'reading',
        passageId: 'passage-3',
        prompt: 'How does Amir feel when the power returns?',
        options: [
          { id: 'a', label: 'Relieved because the evening is over.' },
          { id: 'b', label: 'Angry because Grandfather leaves.' },
          { id: 'c', label: 'Disappointed because he is enjoying the stars.' },
          { id: 'd', label: 'Confused because the television turns off.' },
        ],
      },
      {
        id: 'reading-12',
        type: 'reading',
        passageId: 'passage-3',
        prompt: 'What is the best theme of the passage?',
        options: [
          { id: 'a', label: 'Unexpected moments can teach us something valuable.' },
          { id: 'b', label: 'Televisions are more useful than maps.' },
          { id: 'c', label: 'The Southern Cross only appears during blackouts.' },
          { id: 'd', label: 'Crickets are loudest when people are indoors.' },
        ],
      },
      {
        id: 'reading-13',
        type: 'reading',
        passageId: 'passage-4',
        prompt: 'Why does Nari compare her observations with her grandmother\'s notebook?',
        options: [
          { id: 'a', label: 'To check whether the pattern has happened before.' },
          { id: 'b', label: 'To copy her homework before school begins.' },
          { id: 'c', label: 'To prove that the radio forecast is always wrong.' },
          { id: 'd', label: 'To decide which students should attend assembly.' },
        ],
      },
      {
        id: 'reading-14',
        type: 'reading',
        passageId: 'passage-4',
        prompt: 'Which detail first suggests that the weather may change?',
        options: [
          { id: 'a', label: 'The sky is pale, bright, and almost empty.' },
          { id: 'b', label: 'The official forecast promises a warm afternoon.' },
          { id: 'c', label: 'The pressure needle has dropped sharply.' },
          { id: 'd', label: 'Only three students stop at the weather board.' },
        ],
      },
      {
        id: 'reading-15',
        type: 'reading',
        passageId: 'passage-4',
        prompt: 'How do the students respond to Nari by the end of the passage?',
        options: [
          { id: 'a', label: 'They ignore weather because the storm has passed.' },
          { id: 'b', label: 'They become interested in making observations.' },
          { id: 'c', label: 'They ask the principal to remove the weather board.' },
          { id: 'd', label: 'They decide that forecasts should not be checked.' },
        ],
      },
      {
        id: 'reading-16',
        type: 'reading',
        passageId: 'passage-4',
        prompt: 'What is the best meaning of "paying attention to the world before it had to shout"?',
        options: [
          { id: 'a', label: 'Noticing small signs before something becomes obvious.' },
          { id: 'b', label: 'Waiting indoors until a storm has completely ended.' },
          { id: 'c', label: 'Listening only when weather reports are loud.' },
          { id: 'd', label: 'Avoiding school events whenever clouds appear.' },
        ],
      },
      {
        id: 'reading-cloze-1',
        type: 'reading-cloze',
        prompt:
          'Choose the best word for each blank in the passage. Each blank has four options.',
        passage: {
          id: 'cloze-passage-1',
          title: 'The Library Key',
          text:
            'When Mina arrived at the library, the front door was already {blank-1}. She checked the noticeboard and saw that the librarian was away at a meeting. Instead of going home, Mina walked around the side path and found a small return slot near the back wall. A note beside it said, "Use this only for books that are {blank-2} today." Mina had promised to return her science book before lunch, so she slid it carefully through the opening.\n\n' +
            'Just as she turned to leave, she heard a soft sound from inside. A stack of books had fallen near the window, and one book was partly blocking the heater. Mina knew she could not enter the building, but she also knew that ignoring the problem would be {blank-3}. She ran to the school office and explained what she had seen. The office assistant found the spare key and opened the library. Together, they moved the books away from the heater.\n\n' +
            'Later that afternoon, the librarian thanked Mina for being {blank-4}. Mina shrugged and said she had only noticed something unusual. The librarian smiled. "That is often how people help," she said. "They notice, and then they choose to {blank-5}."',
        },
        blanks: [
          {
            id: 'blank-1',
            label: 'Blank 1',
            options: [
              { id: 'a', label: 'painted' },
              { id: 'b', label: 'locked' },
              { id: 'c', label: 'polished' },
              { id: 'd', label: 'hidden' },
            ],
          },
          {
            id: 'blank-2',
            label: 'Blank 2',
            options: [
              { id: 'a', label: 'due' },
              { id: 'b', label: 'heavy' },
              { id: 'c', label: 'silent' },
              { id: 'd', label: 'borrowed' },
            ],
          },
          {
            id: 'blank-3',
            label: 'Blank 3',
            options: [
              { id: 'a', label: 'careless' },
              { id: 'b', label: 'ordinary' },
              { id: 'c', label: 'patient' },
              { id: 'd', label: 'popular' },
            ],
          },
          {
            id: 'blank-4',
            label: 'Blank 4',
            options: [
              { id: 'a', label: 'curious' },
              { id: 'b', label: 'forgetful' },
              { id: 'c', label: 'responsible' },
              { id: 'd', label: 'confused' },
            ],
          },
          {
            id: 'blank-5',
            label: 'Blank 5',
            options: [
              { id: 'a', label: 'act' },
              { id: 'b', label: 'wait' },
              { id: 'c', label: 'argue' },
              { id: 'd', label: 'hide' },
            ],
          },
        ],
      },
      {
        id: 'reading-sentence-1',
        type: 'reading-sentence-insertion',
        prompt:
          'Choose the sentence that best fits each blank in the passage. There is one extra sentence.',
        passage: {
          id: 'sentence-passage-1',
          title: 'The Long Way Home',
          text:
            'Eli usually took the shortest path home from school, cutting across the oval and passing the bakery before turning into his street. That afternoon, however, the oval gates were closed for repairs. {sentence-1}\n\n' +
            'At first, Eli was annoyed by the delay. The footpath curved behind the community centre, a place he had never paid much attention to. Through the open door, he saw several students sorting boxes of donated books. {sentence-2}\n\n' +
            'Eli stepped inside and offered to carry a box to the storeroom. One box became three, and soon he was helping to arrange the books by subject. {sentence-3}\n\n' +
            'When he finally reached home, he was later than usual but in a better mood than he expected. The next week, he chose the longer path again. {sentence-4}',
        },
        blanks: [
          { id: 'sentence-1', label: 'Blank 1' },
          { id: 'sentence-2', label: 'Blank 2' },
          { id: 'sentence-3', label: 'Blank 3' },
          { id: 'sentence-4', label: 'Blank 4' },
        ],
        options: [
          {
            id: 'a',
            label:
              'He had to follow a longer route along the back streets instead.',
          },
          {
            id: 'b',
            label:
              'One girl waved and explained that they were preparing for a weekend book sale.',
          },
          {
            id: 'c',
            label:
              'By the time the last shelf was full, he had forgotten to check his watch.',
          },
          {
            id: 'd',
            label:
              'This time, it was not because the oval gates were closed.',
          },
          {
            id: 'e',
            label:
              'The bakery had already sold its last loaf before the lunch bell rang.',
          },
        ],
      },
      {
        id: 'reading-extract-match-1',
        type: 'reading-extract-matching',
        prompt:
          'For each statement, choose the extract (A, B, C or D) that it matches. The extracts may be chosen more than once.',
        theme: 'community projects',
        extracts: [
          {
            id: 'a',
            title: 'Extract A',
            text:
              'The garden behind the library began as a patch of cracked soil and two tired benches. A group of students asked whether they could plant herbs there, and the principal agreed as long as they kept the path clear. At first the project looked small, but it changed the way people used the space. Teachers began holding reading sessions outside, younger students watered the mint at lunchtime, and families donated seedlings on Friday afternoons.\n\n' +
              'The students soon learned that enthusiasm was not enough. During the hottest week of summer, half the lettuce wilted because nobody had checked the watering roster. After that, the group created a notebook where each volunteer recorded what had been done. The garden became more successful when care turned into a habit rather than a burst of excitement.',
          },
          {
            id: 'b',
            title: 'Extract B',
            text:
              'When the old cinema closed, most people expected the building to stay empty. Instead, a local artist suggested using the foyer as a weekend workshop space. The idea sounded simple, but the first month was difficult. Paint had to be stored safely, broken lights needed replacing, and the noise from one workshop disturbed the chess club next door.\n\n' +
              'By the end of term, the organisers had learned to share the space more carefully. They introduced booking times and invited the chess club to display photographs from its tournaments. The cinema did not become exactly what anyone had imagined. It became something better: a place where different groups had to notice one another.',
          },
          {
            id: 'c',
            title: 'Extract C',
            text:
              'The river clean-up started after a storm pushed plastic bottles and branches against the bridge. Many volunteers arrived with gloves and bags, but the youngest children were asked to record what they found instead of collecting rubbish near the water. Their list showed that most of the plastic came from snack wrappers and drink containers dropped near the sports field.\n\n' +
              'This discovery changed the project. The group still cleaned the riverbank, but it also persuaded the sports club to install extra bins and signs. Removing rubbish helped for a day; understanding where it came from helped for much longer.',
          },
          {
            id: 'd',
            title: 'Extract D',
            text:
              'The homework club was created for students who needed a quiet room after school. It soon became popular, although not always for the reason teachers expected. Some students came because they liked explaining maths to younger classmates. Others came because the library felt calmer than the bus stop. A few attended only when exams were close.\n\n' +
              'The organiser decided not to force everyone to use the club in the same way. Instead, she divided the room into three zones: silent study, paired help, and group planning. Once students could choose the kind of support they needed, the club became both quieter and more useful.',
          },
        ],
        items: [
          {
            id: 'statement-1',
            label: 'Statement 1',
            text:
              'mentions that a project became stronger after a problem exposed the need for a regular system?',
          },
          {
            id: 'statement-2',
            label: 'Statement 2',
            text:
              'suggests that a shared place improved when different groups became more aware of each other?',
          },
          {
            id: 'statement-3',
            label: 'Statement 3',
            text:
              'shows that collecting information changed the aim of the project?',
          },
          {
            id: 'statement-4',
            label: 'Statement 4',
            text:
              'describes a service becoming better after users were allowed to choose between different kinds of support?',
          },
          {
            id: 'statement-5',
            label: 'Statement 5',
            text:
              'refers to families helping a school project by giving materials?',
          },
        ],
        options: [
          { id: 'a', label: 'Extract A' },
          { id: 'b', label: 'Extract B' },
          { id: 'c', label: 'Extract C' },
          { id: 'd', label: 'Extract D' },
        ],
      },
      {
        id: 'reading-dual-1',
        type: 'reading',
        passageIds: ['passage-1', 'passage-2'],
        prompt:
          'Which statement best describes a similarity between "The Hidden Garden" and "A Race Against Rain"?',
        options: [
          {
            id: 'a',
            label:
              'Both passages show characters responding to an unexpected situation.',
          },
          {
            id: 'b',
            label:
              'Both passages focus on characters refusing help from adults.',
          },
          {
            id: 'c',
            label:
              'Both passages describe a competition that must be postponed.',
          },
          {
            id: 'd',
            label:
              'Both passages end with the characters leaving a place unchanged.',
          },
        ],
      },
      {
        id: 'reading-dual-2',
        type: 'reading',
        passageIds: ['passage-1', 'passage-2'],
        prompt:
          'How is Maya\'s response different from Leo and Priya\'s response?',
        options: [
          {
            id: 'a',
            label:
              'Maya chooses to care for a place, while Leo and Priya help move an event to a safer spot.',
          },
          {
            id: 'b',
            label:
              'Maya solves a problem with equipment, while Leo and Priya discover a secret garden.',
          },
          {
            id: 'c',
            label:
              'Maya ignores a written message, while Leo and Priya follow one exactly.',
          },
          {
            id: 'd',
            label:
              'Maya works with her whole class, while Leo and Priya work alone after the fair ends.',
          },
        ],
      },
      {
        id: 'reading-dual-3',
        type: 'reading',
        passageIds: ['passage-1', 'passage-2'],
        prompt:
          'Which detail from the two passages suggests that planning or care helps protect something?',
        options: [
          {
            id: 'a',
            label:
              'The fountain is running clear after Maya waters the garden, and the model bridge stays dry under the covered walkway.',
          },
          {
            id: 'b',
            label:
              'Maya walks past the wall every afternoon, and the hall is filled with music stands.',
          },
          {
            id: 'c',
            label:
              'The herbs smell sharp and clean, and the rain drums loudly overhead.',
          },
          {
            id: 'd',
            label:
              'The wooden door stands open, and two classroom chairs hold up the bridge.',
          },
        ],
      },
      {
        id: 'reading-dual-4',
        type: 'reading',
        passageIds: ['passage-1', 'passage-2'],
        prompt:
          'What lesson is supported by both passages?',
        options: [
          {
            id: 'a',
            label:
              'A useful solution often begins when someone notices what needs attention.',
          },
          {
            id: 'b',
            label:
              'Outdoor places should always be avoided when the weather changes.',
          },
          {
            id: 'c',
            label:
              'Students should wait for adults to solve every practical problem.',
          },
          {
            id: 'd',
            label:
              'Old places are only valuable when they are kept hidden.',
          },
        ],
      },
    ],
  },
  {
    id: 'thinking-skills',
    title: 'Thinking Skills Paper',
    durationMinutes: 10,
    description:
      'This paper contains logical reasoning and pattern questions. Choose the best answer for each question.',
    instructions: [
      'Look carefully for patterns and relationships.',
      'Choose one answer for each question.',
      'Review your answers before submitting.',
    ],
    questions: [
      {
        id: 'thinking-1',
        type: 'multiple-choice',
        prompt:
          'A code changes CAT to DBU. Using the same rule, what does DOG become?',
        options: [
          { id: 'a', label: 'EPH' },
          { id: 'b', label: 'CNG' },
          { id: 'c', label: 'EQH' },
          { id: 'd', label: 'FPI' },
        ],
      },
      {
        id: 'thinking-2',
        type: 'multiple-choice',
        prompt: 'Which picture should come next in the pattern?',
        image: {
          src: '/thinking-pattern-prompt.svg',
          alt: 'A repeating pattern showing circle, triangle, circle, triangle, then a blank space.',
          caption: 'Choose the shape that completes the pattern.',
        },
        options: [
          {
            id: 'a',
            label: 'Circle',
            image: {
              src: '/thinking-option-circle.svg',
              alt: 'A circle.',
            },
          },
          {
            id: 'b',
            label: 'Triangle',
            image: {
              src: '/thinking-option-triangle.svg',
              alt: 'A triangle.',
            },
          },
          {
            id: 'c',
            label: 'Square',
            image: {
              src: '/thinking-option-square.svg',
              alt: 'A square.',
            },
          },
          {
            id: 'd',
            label: 'Diamond',
            image: {
              src: '/thinking-option-diamond.svg',
              alt: 'A diamond.',
            },
          },
        ],
      },
      {
        id: 'thinking-3',
        type: 'multiple-choice',
        prompt:
          'All glims are norps. Some norps are vells. Which statement must be true?',
        options: [
          { id: 'a', label: 'All vells are glims.' },
          { id: 'b', label: 'Some glims are definitely vells.' },
          { id: 'c', label: 'All glims are norps.' },
          { id: 'd', label: 'No norps are glims.' },
        ],
      },
    ],
  },
]
