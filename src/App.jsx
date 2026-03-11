import FeaturedCollection from "./components/FeaturedCollection"
import Navbar from "./components/Navbar"
import NewArrivals from "./components/NewArrivals"
import OfferBanner from "./components/OfferBanner"
import Testimonials from "./components/Testimonials"
import Home from "./pages/Home"
function App() {
  return (
    <>
    <Navbar />
    <Home />
    <FeaturedCollection />
    <OfferBanner />
    <NewArrivals />
    <Testimonials />
    </>
  )
}

export default App
