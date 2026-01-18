import Slider from "./components/Slider"
import Home from "./pages/Home"
import app from '../src/assets/App_download_banner.avif'
import Footer from "./components/Footer"
const App = () => {
  return (
    <>
    <Home/>
    <Slider/>
    <img src={app} alt="" className="mt-[80px]" />
    <Footer/>
    </>
  )
}

export default App