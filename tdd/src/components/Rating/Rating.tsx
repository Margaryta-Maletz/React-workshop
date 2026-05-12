import { useState } from 'react'
import './Rating.css'

export type RatingProps = {
  max?: number
  value?: number
  defaultValue?: number
  onChange?: (value: number) => void
  label?: string
}

function Rating({
  max = 5,
  value,
  defaultValue = 0,
  onChange,
  label = 'Rating',
}: RatingProps) {
  const isControlled = value !== undefined
  const [internal, setInternal] = useState(defaultValue)
  const [hover, setHover] = useState(0)
  const current = isControlled ? value : internal

  const setValue = (v: number) => {
    if (!isControlled) setInternal(v)
    onChange?.(v)
  }

  const display = hover || current

  return (
    <section
      className="rating"
      role="radiogroup"
      aria-label={label}
    >
      <h3>{label}</h3>
      <div className="rating-stars" onMouseLeave={() => setHover(0)}>
        {Array.from({ length: max }, (_, i) => {
          const v = i + 1
          const active = v <= display
          return (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={current === v}
              aria-label={`${v} star${v === 1 ? '' : 's'}`}
              className={active ? 'star active' : 'star'}
              onClick={() => setValue(v)}
              onMouseEnter={() => setHover(v)}
              onFocus={() => setHover(v)}
              onBlur={() => setHover(0)}
            >
              {active ? '★' : '☆'}
            </button>
          )
        })}
      </div>
      <p className="rating-value">
        {current} / {max}
      </p>
    </section>
  )
}

export default Rating

