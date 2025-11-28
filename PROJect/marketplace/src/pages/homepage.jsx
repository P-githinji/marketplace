import NavBar from "../components/navbar.jsx";
import HeroSection from "../components/herosection.jsx";
import Buy from "../components/buttonbuy.jsx";
import Sell from "../components/buttonsell.jsx";
import Footer  from '../components/footer.jsx';
import bgImage from '../assets/fav3.jpg';
import BuyPage from "../components/buypage";
import Carousel from "../components/carousel.jsx";

function HomePage(){

  return(
    <>
     <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
<NavBar />

<div className="text-white m-0 p-0"
      style={{
        minHeight: "calc(100vh - 56px)",  // Subtract navbar height (typically 56px)
        width: "100%",
        backgroundImage: `url(${bgImage})`, 
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}>

<HeroSection />
<div className="d-flex">
    <Buy className="me-5" />
<Sell />
</div>

<Carousel />
</div>
  
<Footer />
</div>
    </>
  )  
}
export default HomePage;