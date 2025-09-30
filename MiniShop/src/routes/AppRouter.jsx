import { Routes, Route } from "react-router-dom"
import Home from "../Pages/Home.jsx"
import CartPage from "../Pages/CartPage"



const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cart" element={<CartPage />} />
    </Routes>
  )
}

export default AppRouter
