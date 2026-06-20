'use client'

interface GalleryLightboxProps {
  images: string[]
  index: number
  alt: string
  onClose: () => void
  onPrev: () => void
  onNext: () => void
  hasPrev: boolean
  hasNext: boolean
}

function ChevronIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      {direction === 'left' ? (
        <path d="M15 18l-6-6 6-6" />
      ) : (
        <path d="M9 18l6-6-6-6" />
      )}
    </svg>
  )
}

export function GalleryLightbox({
  images,
  index,
  alt,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: GalleryLightboxProps) {
  return (
    <div className="gallery-lightbox-overlay" onClick={onClose} role="presentation">
      <div
        className="gallery-lightbox"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`Gallery image ${index + 1} of ${images.length}`}
      >
        <button type="button" className="gallery-lightbox-close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <button
          type="button"
          className="gallery-lightbox-nav gallery-lightbox-nav-prev"
          onClick={onPrev}
          disabled={!hasPrev}
          aria-label="Previous image"
        >
          <ChevronIcon direction="left" />
        </button>

        <figure className="gallery-lightbox-figure">
          <img src={images[index]} alt={`${alt} — image ${index + 1}`} />
          <figcaption className="gallery-lightbox-counter">
            {index + 1} / {images.length}
          </figcaption>
        </figure>

        <button
          type="button"
          className="gallery-lightbox-nav gallery-lightbox-nav-next"
          onClick={onNext}
          disabled={!hasNext}
          aria-label="Next image"
        >
          <ChevronIcon direction="right" />
        </button>
      </div>
    </div>
  )
}
