import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronDown, ChevronUp, Check } from 'lucide-react'

/*
  Props:
  - value, onChange(option)
  - options: [{ value, label, description? }]
  - placeholder, leftIcon (ReactNode), className
*/
const CustomSelect = ({
  value,
  onChange,
  options = [],
  placeholder = 'Select…',
  leftIcon = null,
  className = ''
}) => {
  const buttonRef = useRef(null)
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState({ top: 0, left: 0, width: 0, placeAbove: false })

  // Find the selected option
  const selected = options.find(o => o.value === value) || null

  // Positioning: compute from the trigger every time we open/scroll/resize
  const computePosition = () => {
    if (!buttonRef.current) return
    const rect = buttonRef.current.getBoundingClientRect()
    const viewportSpaceBelow = window.innerHeight - rect.bottom
    const estimatedMenuHeight = Math.min(options.length * 44 + 16, 360) // px
    const placeAbove = viewportSpaceBelow < estimatedMenuHeight && rect.top > estimatedMenuHeight

    // Keep menu within viewport horizontally
    const width = rect.width
    let left = rect.left
    const maxLeft = window.innerWidth - width - 8
    if (left > maxLeft) left = Math.max(8, maxLeft)

    setPos({
      top: placeAbove ? rect.top - 8 : rect.bottom + 8,
      left,
      width,
      placeAbove
    })
  }

  useLayoutEffect(() => {
    if (open) computePosition()
  }, [open, options.length])

  useEffect(() => {
    if (!open) return
    const onScroll = () => computePosition()
    const onResize = () => computePosition()
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onClickAway = (e) => {
      if (!buttonRef.current) return
      if (!buttonRef.current.contains(e.target)) setOpen(false)
    }

    window.addEventListener('scroll', onScroll, true)
    window.addEventListener('resize', onResize)
    window.addEventListener('keydown', onKey)
    window.addEventListener('click', onClickAway)
    return () => {
      window.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('click', onClickAway)
    }
  }, [open])

  const Menu = (
    <div
      style={{
        position: 'fixed',
        top: pos.top,
        left: pos.left,
        width: pos.width,
        zIndex: 99999
      }}
      className="rounded-xl border border-[#8b4513]/20 shadow-2xl bg-[#faf7f0] overflow-hidden"
      role="listbox"
    >
      <div
        className={`max-h-[360px] overflow-auto ${
          pos.placeAbove ? 'rounded-b-xl' : 'rounded-t-xl'
        }`}
      >
        {options.map(opt => {
          const active = opt.value === value
          return (
            <button
              key={opt.value}
              type="button"
              role="option"
              aria-selected={active}
              onClick={() => {
                onChange?.(opt)
                setOpen(false)
              }}
              className={`w-full flex items-start gap-3 px-4 py-3 text-left hover:bg-[#6b8e23]/10 transition ${
                active ? 'bg-[#6b8e23]/15' : ''
              }`}
            >
              <div className="mt-1 text-[#6b8e23]">{active ? <Check size={18} /> : <span className="w-[18px]" />}</div>
              <div>
                <div className="text-[15px] text-[#3e2723]">{opt.label}</div>
                {opt.description && (
                  <div className="text-[12px] text-[#3e2723]/70">{opt.description}</div>
                )}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )

  return (
    <div className={`relative ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center gap-3 rounded-xl border-2 border-[#8b4513]/20 bg-white px-4 py-3 text-left hover:border-[#6b8e23] transition"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="text-[#6b8e23]">{leftIcon}</span>
        <span className="flex-1 text-[#3e2723]">
          {selected ? selected.label : <span className="text-[#3e2723]/60">{placeholder}</span>}
        </span>
        {open ? <ChevronUp size={18} className="text-[#3e2723]/70" /> : <ChevronDown size={18} className="text-[#3e2723]/70" />}
      </button>

      {/* Render menu to a portal so it never gets clipped by parents */}
      {open && createPortal(Menu, document.body)}
    </div>
  )
}

export default CustomSelect