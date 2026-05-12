import { describe, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import Modal from './Modal'

/*
 * Тестирование (Modal.test.tsx):
 * - Проверить, что при isOpen={false} компонент ничего не рендерит
 *   (role="dialog" отсутствует в документе).
 * - Проверить, что при isOpen={true}:
 *     - в документе появляется элемент с role="dialog";
 *     - у него есть атрибут aria-modal="true";
 *     - отображается переданный title (как заголовок) и children (как тело).
 * - Проверить, что клик по кнопке с aria-label="Close dialog" вызывает onClose.
 * - Проверить, что клик по подложке (data-testid="modal-backdrop") вызывает onClose.
 * - Проверить, что клик по содержимому диалога НЕ вызывает onClose
 *   (благодаря stopPropagation).
 * - Проверить, что нажатие клавиши Escape вызывает onClose.
 * - Проверить, что обработчик keydown снимается при размонтировании
 *   и при закрытии модалки.
 * - Проверить, что модалка рендерится через portal в document.body.
 */

describe('Modal', () => {
  it('renders nothing when closed', () => {
    render(
      <Modal isOpen={false} onClose={() => {}}>
        Modal Content
      </Modal>
    )

    const dialogModal = screen.getByRole('dialog');

    expect(dialogModal).not.toBeInTheDocument();
  })

  it('renders dialog when open', () => {
    render(
      <Modal isOpen={true} onClose={() => {}}>
        Modal is opened
      </Modal>
    )

    const dialogModal = screen.getByRole('dialog');

    expect(dialogModal).toBeInTheDocument();
  })
})
