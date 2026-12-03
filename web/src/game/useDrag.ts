// Drag the card toward a side. The buttons stay the complete way to choose.
import { useRef, type PointerEvent } from 'react'
import type { ChoiceSide } from './state'

/** Share of the card width after which a release commits. */
export const COMMIT_AT = 0.3
const SLOP = 8

export function dragSide(dx: number, width: number): ChoiceSide | null {
  return Math.abs(dx) > width * COMMIT_AT ? (dx > 0 ? 'help' : 'harm') : null
}

export function useDrag(opts: { calm: boolean; onLean: (side: ChoiceSide | null) => void; onCommit: (side: ChoiceSide) => void }) {
  const from = useRef<{ id: number; x: number; y: number; dragging: boolean } | null>(null)

  const paint = (card: HTMLElement, dx: number) => {
    const tilt = Math.max(-10, Math.min(10, dx / 20))
    card.style.transform = opts.calm || dx === 0 ? '' : `translateX(${dx}px) rotate(${tilt}deg)`
    const strength = Math.min(1, Math.abs(dx) / (card.offsetWidth * COMMIT_AT || 1))
    card.style.setProperty('--lean-help', String(dx > 0 ? strength : 0))
    card.style.setProperty('--lean-harm', String(dx < 0 ? strength : 0))
  }
  const release = (card: HTMLElement) => {
    from.current = null
    card.classList.remove('dragging')
    paint(card, 0)
    opts.onLean(null)
  }

  return {
    onPointerDown(e: PointerEvent<HTMLElement>) {
      if (e.button !== 0 || !e.isPrimary) return
      from.current = { id: e.pointerId, x: e.clientX, y: e.clientY, dragging: false }
    },
    onPointerMove(e: PointerEvent<HTMLElement>) {
      const start = from.current
      if (!start || start.id !== e.pointerId) return
      const dx = e.clientX - start.x
      if (!start.dragging) {
        // Only a mostly horizontal move is a drag, so scrolling and taps keep working.
        if (Math.abs(dx) < SLOP || Math.abs(dx) <= Math.abs(e.clientY - start.y)) return
        start.dragging = true
        e.currentTarget.setPointerCapture?.(e.pointerId)
        e.currentTarget.classList.add('dragging')
      }
      paint(e.currentTarget, dx)
      opts.onLean(dx > 0 ? 'help' : 'harm')
    },
    onPointerUp(e: PointerEvent<HTMLElement>) {
      const start = from.current
      if (!start || start.id !== e.pointerId) return
      const side = start.dragging ? dragSide(e.clientX - start.x, e.currentTarget.offsetWidth) : null
      release(e.currentTarget)
      if (side) opts.onCommit(side)
    },
    onPointerCancel(e: PointerEvent<HTMLElement>) {
      if (from.current?.id === e.pointerId) release(e.currentTarget)
    },
  }
}
