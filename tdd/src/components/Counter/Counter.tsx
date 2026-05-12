import { useState } from 'react'
import './Counter.css'

export type CounterProps = {
  initial?: number
  step?: number
  label?: string
}

function Counter({ initial = 0, step = 1, label = 'Counter' }: CounterProps) {
  const [count, setCount] = useState(initial)

  return (
    <section className="counter" aria-label={label}>
      <h3>{label}</h3>
      <div className="counter-controls">
        <button
          type="button"
          aria-label="decrement"
          onClick={() => setCount((c) => c - step)}
        >
          −
        </button>
        <span className="counter-value" data-testid="counter-value">
          {count}
        </span>
        <button
          type="button"
          aria-label="increment"
          onClick={() => setCount((c) => c + step)}
        >
          +
        </button>
      </div>
      <button
        type="button"
        className="counter-reset"
        onClick={() => setCount(initial)}
      >
        Reset
      </button>
    </section>
  )
}

export default Counter

