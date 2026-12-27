import { useEffect, useRef, useState } from 'react'
import { Maximize2, X } from 'lucide-react'
import './Figure.css'

// A screenshot or photo with a caption. Tapping it opens the full-size image
// in a dialog, so small screenshot text can be read on a phone.
// `focusClassName` (optional) shows only the part of a wide screenshot that
// matters, with a ring on the thing to click. That class, in the page's CSS,
// sets the crop (aspect-ratio, img width and margin) and the ring position
// (.figure-marker). The dialog still shows the whole image.
export default function Figure({ src, alt, caption, focusClassName }) {
  const [isEnlarged, setIsEnlarged] = useState(false)
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!isEnlarged || !dialog) return
    if (typeof dialog.showModal === 'function') dialog.showModal()
    else dialog.setAttribute('open', '')
  }, [isEnlarged])

  const close = () => {
    dialogRef.current?.close?.()
    setIsEnlarged(false)
  }

  return (
    <figure className="figure">
      <button
        type="button"
        className={['figure-open', focusClassName && `figure-open-focus ${focusClassName}`].filter(Boolean).join(' ')}
        onClick={() => setIsEnlarged(true)}
      >
        <img src={src} alt={alt} loading="lazy" />
        {focusClassName && <span className="figure-marker" aria-hidden="true" />}
        <span className="visually-hidden">Enlarge image</span>
      </button>
      <figcaption className="figure-caption">
        {caption && <span className="figure-caption-text">{caption}</span>}
        <button type="button" className="figure-enlarge" onClick={() => setIsEnlarged(true)}>
          <Maximize2 size={13} aria-hidden="true" />
          <span>Enlarge</span>
        </button>
      </figcaption>

      {isEnlarged && (
        <dialog
          ref={dialogRef}
          className="figure-dialog"
          aria-label={alt}
          onClose={() => setIsEnlarged(false)}
          onClick={(event) => event.target === event.currentTarget && close()}
        >
          <button type="button" className="figure-dialog-close" onClick={close} aria-label="Close enlarged image">
            <X size={22} aria-hidden="true" />
          </button>
          <img src={src} alt="" />
        </dialog>
      )}
    </figure>
  )
}
