'use client'

import { useEffect } from 'react'

/**
 * Replaces the default cursor with a simple feather quill SVG.
 * The SVG is inlined as a data-URI so no extra network request is needed.
 * The hot-spot is placed at the tip of the nib (bottom-left of the feather).
 */
export function FeatherCursor() {
  useEffect(() => {
    // Simple 2-tone feather quill pointing down-left, ~28px tall
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="36" viewBox="0 0 28 36">
        <!-- vane left -->
        <path d="M14 3 Q4 12 3 26 Q8 20 13 18 Q10 27 8 34"
              fill="#d4b896" stroke="#8b6040" stroke-width="0.8"/>
        <!-- vane right -->
        <path d="M14 3 Q24 12 24 24 Q19 19 15 18 Q17 27 19 32"
              fill="#e8caa8" stroke="#a08060" stroke-width="0.8"/>
        <!-- spine -->
        <line x1="14" y1="3" x2="9" y2="34"
              stroke="#7a4a20" stroke-width="1.2" stroke-linecap="round"/>
        <!-- nib tip -->
        <path d="M9 32 Q8 35 8 36 L9 34 L10 35 Z"
              fill="#1a0a02"/>
      </svg>
    `.trim()

    const encoded = `url("data:image/svg+xml,${encodeURIComponent(svg)}") 8 36, auto`

    // Apply to every element — the hot-spot (8 36) sits at the nib tip
    const style = document.createElement('style')
    style.id = '__feather-cursor__'
    style.textContent = `*, *::before, *::after { cursor: ${encoded} !important; }`
    document.head.appendChild(style)

    return () => {
      document.getElementById('__feather-cursor__')?.remove()
    }
  }, [])

  return null
}
