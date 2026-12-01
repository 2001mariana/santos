import { Route, Routes } from "react-router"
import SaintsFromUrl from "../features/saints/pages/SaintsFromUrl"
import HomePage from "../features/saints/pages/Home"
import SaintsTodayPage from "../features/saints/pages/SaintsTodayPage"
import NotFoundPage from "./NotFoundPage"

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/saints/today" element={<SaintsTodayPage />} />
      <Route path="/saints/:id" element={<SaintsFromUrl />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default AppRouter
