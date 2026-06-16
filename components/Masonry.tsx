'use client'

interface MasonryItem {
  id: string
  img: string
}

interface MasonryProps {
  items: MasonryItem[]
}

export function Masonry({ items }: MasonryProps) {
  if (!items.length) return null

  return (
    <div className="gallery-masonry">
      {items.map((item) => (
        <div key={item.id} className="gallery-masonry-item">
          <img src={item.img} alt="" loading="lazy" />
        </div>
      ))}
    </div>
  )
}
