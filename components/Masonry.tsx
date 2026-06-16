'use client'

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { gsap } from 'gsap'

interface MasonryItem {
  id: string
  img: string
  height: number
}

interface GridItem extends MasonryItem {
  x: number
  y: number
  w: number
  h: number
}

interface MasonryProps {
  items: MasonryItem[]
}

function useContainerWidth() {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)

  useLayoutEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([entry]) => {
      setWidth(entry.contentRect.width)
    })
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])

  return [ref, width] as const
}

function preloadImages(urls: string[]) {
  return Promise.all(
    urls.map(
      (src) =>
        new Promise<void>((resolve) => {
          const img = new Image()
          img.src = src
          img.onload = img.onerror = () => resolve()
        })
    )
  )
}

export function Masonry({ items }: MasonryProps) {
  const [containerRef, width] = useContainerWidth()
  const [imagesReady, setImagesReady] = useState(false)
  const columns = width >= 480 ? 2 : 1

  useEffect(() => {
    preloadImages(items.map((i) => i.img)).then(() => setImagesReady(true))
  }, [items])

  const grid = useMemo<GridItem[]>(() => {
    if (!width) return []
    const colHeights = new Array(columns).fill(0)
    const gap = 12
    const columnWidth = (width - (columns - 1) * gap) / columns

    return items.map((child) => {
      const col = colHeights.indexOf(Math.min(...colHeights))
      const x = col * (columnWidth + gap)
      const height = child.height / 2
      const y = colHeights[col]
      colHeights[col] += height + gap
      return { ...child, x, y, w: columnWidth, h: height }
    })
  }, [columns, items, width])

  const containerHeight = grid.length
    ? Math.max(...grid.map((item) => item.y + item.h))
    : 0

  const hasMounted = useRef(false)

  useEffect(() => {
    hasMounted.current = false
  }, [items])

  useLayoutEffect(() => {
    if (!imagesReady || !grid.length) return

    grid.forEach((item, index) => {
      const selector = `[data-masonry-key="${item.id}"]`
      const animProps = { x: item.x, y: item.y, width: item.w, height: item.h }

      if (!hasMounted.current) {
        gsap.fromTo(
          selector,
          { opacity: 0, y: item.y + 40, width: item.w, height: item.h },
          { opacity: 1, ...animProps, duration: 0.55, ease: 'power3.out', delay: index * 0.05 }
        )
      } else {
        gsap.to(selector, { ...animProps, duration: 0.45, ease: 'power3.out', overwrite: 'auto' })
      }
    })

    hasMounted.current = true
  }, [grid, imagesReady])

  if (!items.length) return null

  return (
    <div ref={containerRef} className="gallery-masonry" style={{ height: containerHeight }}>
      {grid.map((item) => (
        <div
          key={item.id}
          data-masonry-key={item.id}
          className="gallery-masonry-item"
          style={{ willChange: 'transform, width, height, opacity' }}
        >
          <img src={item.img} alt="" loading="lazy" />
        </div>
      ))}
    </div>
  )
}
