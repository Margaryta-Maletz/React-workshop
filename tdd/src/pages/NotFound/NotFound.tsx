import { Link } from 'react-router-dom'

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

