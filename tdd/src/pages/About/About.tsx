// Анрей

/**
 * Страница About — информационная страница приложения.
 *
 * Назначение:
 * - Отображается по маршруту "/about".
 * - Содержит краткое описание приложения и его назначения.
 *
 * Что должна включать страница:
 * 1. Семантический контейнер <section id="about">.
 * 2. Заголовок <h1> с текстом "About".
 * 3. Параграф <p> с описанием приложения
 *    (например: "This is a small TDD workshop application built with React and Vite.").
 *
 * Требования к доступности (a11y):
 * - Использовать семантические теги (<section>, <h1>, <p>).
 * - Заголовок <h1> должен быть один на странице.
 *
 */

function About() {
  return (
    <section id="about" data-testid="about">
      <h1>About</h1>
      <p>This is a small TDD workshop application built with React and Vite.</p>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, ducimus?</p>
    </section>
  )
}

export default About
