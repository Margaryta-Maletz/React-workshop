import { describe, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Counter from './Counter';

/*
 * Тестирование (Counter.test.tsx):
 * - Проверить, что компонент рендерится без ошибок.
 * - Проверить, что по умолчанию начальное значение равно 0
 *   (через data-testid="counter-value").
 * - Проверить, что пропс `initial` задаёт начальное значение.
 * - Проверить, что клик по кнопке с aria-label="increment" увеличивает значение на step.
 * - Проверить, что клик по кнопке с aria-label="decrement" уменьшает значение на step
 *   (включая отрицательные значения).
 * - Проверить, что пропс `step` корректно влияет на величину изменения.
 * - Проверить, что кнопка "Reset" возвращает значение к initial.
 * - Проверить, что пропс `label` отображается как заголовок и используется
 *   в aria-label контейнера.
 */

describe('Counter', () => {
  it('renders with initial value', () => {
    render(<Counter initial={1} />);
    expect(screen.getByTestId('counter-value')).toHaveTextContent('1')
  })

  it('renders without initial value', () => {
    render(<Counter />);
    expect(screen.getByTestId('counter-value')).toHaveTextContent('0')
  })

  it('', () => {
    render(<Counter initial={1} step={1}/>);
    fireEvent.click(screen.getByLabelText('decrement'))
    expect(screen.getByTestId('counter-value')).toHaveTextContent('0')
  })

  it('', () => {
    render(<Counter initial={1} step={1}/>);
    fireEvent.click(screen.getByLabelText('increment'))
    expect(screen.getByTestId('counter-value')).toHaveTextContent('2')
  })
})

