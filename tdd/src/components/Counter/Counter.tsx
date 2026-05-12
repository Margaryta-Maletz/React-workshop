import './Counter.css';
import { useState } from 'react';

// Yulia
/**
 * Компонент Counter — простой счётчик с кнопками управления.
 *
 * Назначение:
 * - Демонстрирует работу локального состояния (useState).
 * - Используется как учебный пример для отработки TDD-подхода.
 *
 * Что должен включать компонент:
 * 1. Семантический контейнер <section className="counter"> с aria-label,
 *    равным переданному пропсу `label`.
 * 2. Заголовок <h3> с текстом из пропса `label`.
 * 3. Блок управления <div className="counter-controls"> с тремя элементами:
 *    - Кнопка уменьшения значения (aria-label="decrement").
 *    - Текущее значение в <span className="counter-value"> с
 *      data-testid="counter-value".
 *    - Кнопка увеличения значения (aria-label="increment").
 * 4. Кнопка сброса <button className="counter-reset"> с текстом "Reset",
 *    возвращающая значение к initial.
 *
 * Пропсы:
 * - initial?: number — начальное значение счётчика (по умолчанию 0).
 * - step?: number — шаг изменения значения (по умолчанию 1).
 * - label?: string — подпись счётчика (по умолчанию "Counter").
 *
 * Логика:
 * - Текущее значение хранится в локальном state через useState(initial).
 * - Кнопка increment увеличивает значение на step.
 * - Кнопка decrement уменьшает значение на step (значение может стать отрицательным).
 * - Кнопка Reset возвращает значение к initial.
 *
 * Требования к доступности (a11y):
 * - Все кнопки должны иметь понятный aria-label или текстовое содержимое.
 * - Контейнер имеет aria-label для группировки.
 * - Все интерактивные элементы доступны с клавиатуры.
 *
 * Требования к стилизации:
 * - Стили вынесены в отдельный файл Counter.css.
 *
 */

function Counter({initial = 0, step=1, label='counter'}) {
const [value, setValue] = useState(initial);

const increment = () => setValue((prev) => prev + step);
const decrement = () => setValue((prev) => prev - step);
const reset = () => setValue(initial);

  return (
    <section className="counter" aria-label={label}>
      <h3>{label}</h3>
      <div className="counter-controls">
      <button 
        onClick={decrement}
        aria-label="decrement"
        type="button"
      >
        -
      </button>
      
       <span 
       className="counter-value"
       data-testid="counter-value"
       > 
       {value}
       </span>  

      <button 
        onClick={increment}
        aria-label="increment"
        type="button"
      >
        +
      </button>
      </div>
      
      <button 
        className="counter-reset"
        onClick={reset}
        aria-label="reset"
        type="button"
      >
        Reset
      </button>
      
    </section>
  )
}

export default Counter
