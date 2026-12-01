import { useEffect } from "react"
import { Link } from "react-router"
import { useState } from "react"
import SaintCard from "../components/SaintCard"
import { getSaints } from "../services/saints.service"
import type { SaintSeed } from "../types/saint.types"

function HomePage() {
  const [saints, setSaints] = useState<SaintSeed[]>([])

  useEffect(() => {
    async function fetchSaints() {
      const saints = await getSaints()
      setSaints(saints)
    }

    fetchSaints()
  }, [])

  useEffect(() => {
    console.log(saints)
  }, [saints])

  return (
    <main className="home-page">
      <div className="home__header">
        <h1 className="home__header--title">Catholic Saints</h1>
        <Link className="home__header--button" to="/saints/today">
          Click here to see today's Catholic saints
        </Link>
      </div>
      <div className="home__saints">
        {saints.map((saint) => (
          <SaintCard key={saint.id} saint={saint} />
        ))}
      </div>
    </main>
  )
}

export default HomePage
