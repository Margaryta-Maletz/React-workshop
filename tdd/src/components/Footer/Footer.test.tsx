import { describe, it } from 'vitest'
// import { render, screen } from '@testing-library/react'
// import Footer from './Footer'

/*
 * Тестирование (Footer.test.tsx):
 * - Проверить, что компонент рендерится без ошибок.
 * - Проверить наличие landmark-роли "contentinfo" (тег <footer>).
 * - Проверить наличие <nav> с aria-label, описывающим назначение (например, "GitHub links").
 * - Проверить, что по умолчанию рендерятся ссылки на github.com:
 *     - все ссылки имеют href, содержащий "github.com";
 *     - target="_blank";
 *     - rel содержит "noopener".
 * - Проверить, что при передаче пропса `links` рендерятся именно они
 *   (label и href соответствуют переданным).
 * - Проверить, что при передаче пропса `year` он отображается в копирайте.
 * - Проверить, что без пропса `year` отображается текущий год.
 */

describe('Footer', () => {
  it('renders the footer landmark', () => {

  })
})
