import { Route, Routes } from "react-router"
import ShowCustomers from "./components/ShowCustomers"
import Navbar from "./components/Navbar"
import HomePage from "./components/HomePage"
import NotFound from "./NotFound"
import Showtransactions from "./components/Showtransactions"

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="/customers" element={<ShowCustomers />} />
        <Route path="/transactions/:custid" element={<Showtransactions />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App