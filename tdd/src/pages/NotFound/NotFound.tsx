//Maryna Drob(dromari)
/**
 * Страница NotFound — страница ошибки 404.
 *
 * Назначение:
 * - Отображается для всех несуществующих маршрутов (catch-all "*").
 * - Информирует пользователя об отсутствии запрошенной страницы.
 * - Предлагает вернуться на главную.
 *
 * Что должна включать страница:
 * 1. Семантический контейнер <section id="not-found">.
 * 2. Заголовок <h1> с текстом вида "404 — Page not found".
 * 3. Параграф <p> с пояснением (например: "The page you are looking for does not exist.").
 * 4. Ссылка <Link to="/"> из react-router-dom с текстом "Go home",
 *    ведущая на главную страницу.
 *
 * Требования к доступности (a11y):
 * - Использовать семантические теги (<section>, <h1>, <p>).
 * - Ссылка должна быть доступна с клавиатуры.
 * - Заголовок <h1> должен быть один на странице.
 *
 */

import { Link } from "react-router-dom"

function NotFound() {
  return (
    <section id="not-found">
      <h1>404 — Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/">Go home</Link>
    </section>
  )
}

export default NotFound
