import NavbarWorker from "../components/NavbarWorker"
import Footer from "../components/Footer"
import { Outlet } from "react-router-dom"

export default function WorkerLayout() {
  return (
    <>
      <NavbarWorker />
      <Outlet />
      <Footer />
    </>
  )
}
