import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import { IMAGE_SIZES, VIEWS, type Room } from '../portfolio'
import { IconButton } from './Button'
import { useFocusTrap } from './Modal'
import { Photo } from './Photo'
import { SaveButton } from './SaveButton'

export function Gallery({ room }: { room: Room }) {
  const [index, setIndex] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useFocusTrap(expanded, ref, () => setExpanded(false))
  const count = room.views.length
  const view = room.views[index]

  useEffect(() => {
    if (!expanded) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'ArrowRight') setIndex(i => (i + 1) % count)
      if (event.key === 'ArrowLeft') setIndex(i => (i + count - 1) % count)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [count, expanded])

  return (
    <>
      <div className="relative">
        <button type="button" className="block w-full cursor-zoom-in" onClick={() => setExpanded(true)} aria-label={`Enlarge ${room.name}`}>
          <img src={`/images/${view}.webp`} alt={VIEWS[view]} width={IMAGE_SIZES[view][0]} height={IMAGE_SIZES[view][1]} loading="lazy" className="w-full bg-paper-2" />
          <span className="absolute right-3 bottom-3 rounded-full bg-black/60 p-3 text-white"><Maximize2 size={17} /></span>
        </button>
        <SaveButton id={room.id} name={room.name} className="absolute top-3 right-3" />
      </div>
      {count > 1 && (
        <div className="mt-3 flex gap-3">
          {room.views.map((key, i) => (
            <button type="button" key={key} onClick={() => setIndex(i)} aria-pressed={index === i}
              aria-label={`View ${i + 1} of ${count}, ${VIEWS[key]}`}
              className="w-1/4 max-w-32 opacity-60 hover:opacity-100 aria-pressed:opacity-100 aria-pressed:outline-2 aria-pressed:outline-offset-2">
              <Photo name={key} alt="" className="aspect-[3/2]" sizes="128px" />
            </button>
          ))}
        </div>
      )}
      {expanded && createPortal(
        <div ref={ref} role="dialog" aria-modal="true" aria-label={room.name}
          className="on-dark fixed inset-0 z-[90] flex flex-col bg-night p-4 text-snow">
          <div className="flex items-center justify-between pb-3">
            <span>{room.name} · {index + 1} / {count}</span>
            <IconButton tone="light" aria-label="Close gallery" onClick={() => setExpanded(false)}><X /></IconButton>
          </div>
          <img src={`/images/${view}.webp`} alt={VIEWS[view]} className="min-h-0 w-full flex-1 object-contain" />
          <div className="flex items-center justify-center gap-5 pt-4">
            {count > 1 && <IconButton tone="light" aria-label="Previous view" onClick={() => setIndex((index + count - 1) % count)}><ArrowLeft /></IconButton>}
            <p className="max-w-xl text-center text-sm" aria-live="polite">{VIEWS[view]}</p>
            {count > 1 && <IconButton tone="light" aria-label="Next view" onClick={() => setIndex((index + 1) % count)}><ArrowRight /></IconButton>}
          </div>
        </div>, document.body
      )}
    </>
  )
}
