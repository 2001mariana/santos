import type { SaintSeed } from "../types/saint.types"

interface SaintCardProps {
  saint: SaintSeed
}

function formatCategory(category: string) {
  return category.charAt(0).toUpperCase() + category.slice(1)
}

function formatDate(isoDate: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${isoDate}T00:00:00`))
}

function SaintCard({ saint }: SaintCardProps) {
  const lifespan = saint.deathYear - saint.birthYear

  return (
    <article className="saint-profile">
      <figure className="saint-profile__media">
        <img
          className="saint-profile__image"
          src={saint.image.src}
          alt={saint.image.alt}
          width={saint.image.width}
          height={saint.image.height}
        />
        <p className="saint-profile__years">
          {saint.birthYear}
          <span className="saint-profile__years-separator" aria-hidden="true">
            —
          </span>
          {saint.deathYear}
        </p>
        <figcaption className="saint-profile__credit">
          Foto: {saint.image.credit}
        </figcaption>
      </figure>

      <div className="saint-profile__body">
        <ul className="saint-profile__categories">
          {saint.categories.map((category) => (
            <li className="saint-profile__category" key={category}>
              {formatCategory(category)}
            </li>
          ))}
        </ul>

        <header className="saint-profile__header">
          <p className="saint-profile__kicker">Santo do acervo</p>
          <h2 className="saint-profile__name">{saint.name}</h2>
          <p className="saint-profile__title">{saint.title}</p>
          <p className="saint-profile__lifespan">
            {saint.birthYear}–{saint.deathYear}
            <span className="saint-profile__lifespan-detail">
              {lifespan} anos de vida
            </span>
          </p>
        </header>

        <p className="saint-profile__summary">{saint.summary}</p>

        <section className="saint-profile__section">
          <h3 className="saint-profile__section-title">Biografia</h3>
          {saint.biography.map((paragraph) => (
            <p className="saint-profile__paragraph" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </section>

        {saint.miracles.length > 0 && (
          <section className="saint-profile__section saint-profile__section--miracles">
            <h3 className="saint-profile__section-title">Tradição</h3>
            <ul className="saint-profile__miracles">
              {saint.miracles.map((miracle) => (
                <li className="saint-profile__miracle" key={miracle.id}>
                  <h4 className="saint-profile__miracle-title">{miracle.title}</h4>
                  <p className="saint-profile__miracle-text">{miracle.description}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <footer className="saint-profile__meta">
          <span className="saint-profile__slug">{saint.slug}</span>
          <span className="saint-profile__updated">
            Atualizado em {formatDate(saint.updatedAt)}
          </span>
        </footer>
      </div>
    </article>
  )
}

export default SaintCard
