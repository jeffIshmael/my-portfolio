'use client'

interface MasonryItem {
  id: string
  img: string
}

interface MasonryProps {
  items: MasonryItem[]
  onImageClick?: (index: number) => void
}

export function Masonry({ items, onImageClick }: MasonryProps) {
  if (!items.length) return null

  return (
    <div className="gallery-masonry">
      {items.map((item, index) => (
        <button
          key={item.id}
          type="button"
          className="gallery-masonry-item"
          onClick={() => onImageClick?.(index)}
          aria-label={`View image ${index + 1}`}
        >
          <img src={item.img} alt="" loading="lazy" />
        </button>
      ))}
    </div>
  )
}
