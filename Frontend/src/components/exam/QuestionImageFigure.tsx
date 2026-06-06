import type { QuestionImage } from '../../data/paperTypes'

type QuestionImageFigureProps = {
  image: QuestionImage
}

function QuestionImageFigure({ image }: QuestionImageFigureProps) {
  return (
    <figure className="my-4 overflow-hidden rounded-md border border-[#d7e6f2] bg-white">
      <img
        className="max-h-90 w-full object-contain"
        src={image.src}
        alt={image.alt}
      />
      {image.caption && (
        <figcaption className="border-t border-[#d7e6f2] bg-[#fbfdff] px-3 py-2 text-sm text-[#526070]">
          {image.caption}
        </figcaption>
      )}
    </figure>
  )
}

export default QuestionImageFigure
