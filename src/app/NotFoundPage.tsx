import { Link } from "react-router"

function NotFoundPage() {
  return (
    <main className="not-found-page">
      <h1>Page not found</h1>
      <p>The page you requested does not exist.</p>
      <Link className="button-link" to="/">
        Voltar à página inicial
      </Link>
    </main>
  )
}

export default NotFoundPage
