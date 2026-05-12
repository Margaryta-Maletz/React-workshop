import './Modal.css'

/**
 * Компонент Modal — модальное окно (диалог), отрисовываемое через React Portal.
 *
 * Назначение:
 * - Отображает поверх остальной страницы произвольный контент.
 * - Поддерживает закрытие по кнопке, по клику на подложку и по клавише Escape.
 * - Рендерится в document.body через createPortal, чтобы не зависеть
 *   от структуры родительского DOM.
 *
 * Что должен включать компонент:
 * 1. Возврат null, если isOpen === false.
 * 2. Подложку <div className="modal-backdrop"> с data-testid="modal-backdrop"
 *    и обработчиком onClick, вызывающим onClose.
 * 3. Контейнер диалога <div className="modal"> с:
 *    - role="dialog"
 *    - aria-modal="true"
 *    - aria-label, равным title (или "Dialog", если title не задан)
 *    - onClick с stopPropagation, чтобы клик внутри не закрывал модалку.
 * 4. Опциональный заголовок <h2 className="modal-title"> с текстом title.
 * 5. Тело <div className="modal-body"> с children.
 * 6. Кнопка <button className="modal-close"> с aria-label="Close dialog"
 *    и текстом "Close", вызывающая onClose.
 * 7. Эффект useEffect: при isOpen подписаться на keydown и закрывать
 *    модалку по клавише Escape; отписаться при размонтировании или закрытии.
 *
 * Пропсы:
 * - isOpen: boolean — открыта ли модалка.
 * - onClose: () => void — колбэк закрытия.
 * - title?: string — заголовок диалога.
 * - children: ReactNode — содержимое тела.
 *
 * Требования к доступности (a11y):
 * - role="dialog" и aria-modal="true" у диалога.
 * - aria-label либо явный заголовок диалога.
 * - Закрытие по Escape.
 * - Кнопка закрытия с понятным aria-label.
 *
 * Требования к стилизации:
 * - Стили вынесены в отдельный файл Modal.css.
 * - Подложка перекрывает экран и затемняет содержимое.
 * - Диалог центрируется на экране.
 *
 */

function Modal() {
  return (
    <div>
      Это MODAL
    </div>
  )
}

export default Modal
