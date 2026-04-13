import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="plain-page">
      <h1>Page not found</h1>
      <p>
        This route is not part of the current shell. <Link to="/home">Go back home</Link>.
      </p>
    </section>
  )
}
