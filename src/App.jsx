
import { Routes,  Route} from "react-router-dom"
import "./styles/global.css"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Register from "./pages/Register"
function App() {

  return (
    <>
    <Navbar/>
    <Routes>
        <Route path="/" element={<Home/> } />
        <Route path="/register" element={<Register/> } />
    </Routes>
    </>
  )
}

export default App
