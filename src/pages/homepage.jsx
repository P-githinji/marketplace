import NavBar from "../components/navbar.jsx";
import HeroSection from "../components/herosection.jsx";
import Buy from "../components/buttonbuy.jsx";
import Sell from "../components/buttonsell.jsx";
import Footer  from '../components/footer.jsx';
import bgImage from '../assets/fav3.jpg';
import BuyPage from "../components/buypage.jsx";
import Carousel from "../components/carousel.jsx";
import Search from "../components/searchbox.jsx";
import axios from "axios";
import { useState,useEffect } from 'react';
import { useLocation } from 'react-router-dom';






function HomePage(){
  const [items,setItems]=useState([]);
  // Get keyword from URL
   const location = useLocation();
  const keyword = new URLSearchParams(location.search).get("keyword");

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const { data } = await axios.get(
          `http://127.0.0.1:8000/api/items/?keyword=${keyword || ""}`
        );
        setItems(data);
      } catch (error) {
        console.error('Error fetching items:', error);
      }
    };

    fetchItems();
  }, [keyword]); 


/*
   useEffect(() => {
    const fetchItems = async () => {
      try {
        const { data } = await axios.get('http://127.0.0.1:8000/api/items/');
        setItems(data);
      } catch (error) {
        console.error('Error fetching items:', error);
      }
    };
    fetchItems();
  }, []);
*/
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
<hr/>
<Carousel />
<hr/>
<Search />
<hr/>
<div className="row g-4 mt-5 mb-5 me-3 ms-3">
          {items.length > 0 ? (
            items.map((item) => (
              <BuyPage key={item.id} item={item} showActionsbtn={false} showBuybtn={true} />
            ))
          ) : (
            <p>You dont have any items for sells, please add one.</p>
          )}
        </div>

</div>
  
<Footer />
</div>
    </>
  )  
}
export default HomePage;