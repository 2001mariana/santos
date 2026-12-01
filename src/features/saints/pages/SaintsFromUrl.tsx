import { useParams } from "react-router"

function SaintsFromUrl() {
    const { id } = useParams()

  return (
    <div>
      Saints From URL Page: {id}
    </div>
  )
}

export default SaintsFromUrl