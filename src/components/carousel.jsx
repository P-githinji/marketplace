import image from "../assets/toss.jpg"
import img1 from "../assets/shopping.jpg"
import img2 from "../assets/order.jpg"
import img3 from "../assets/ord.jpg"
import img4 from "../assets/digital.jpg"
import img5 from "../assets/mark.jpg"
import img6 from "../assets/welcome.jpg"

function Carousel(){
    return(<>
    
<div id="carouselExampleIndicators" className="carousel slide"  data-bs-ride="carousel" data-bs-interval="3000" style={{ marginTop: '20px', marginBottom: '30px' }} >
  
  <div className="carousel-indicators mt-5">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="3" aria-label="Slide 4"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="4" aria-label="Slide 5"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="5" aria-label="Slide 6"></button>
  </div>
  <div className="carousel-inner">
    <div className="carousel-item">
      <img src={img6} className="d-block mx-auto w-50 mb-5" 
        alt="..." 
        style={{ 
          height: "300px",
                 // Set fixed height
          objectFit: "cover",     // Cover entire area (will crop if needed)
          objectPosition: "center",
          borderRadius:"20px" // Keep centered
        }}/>
    </div>
    <div className="carousel-item active">
      <img src={image} className="d-block mx-auto w-50 mb-5" 
        alt="..." 
        style={{ 
          height: "300px",
                 // Set fixed height
          objectFit: "cover",     // Cover entire area (will crop if needed)
          objectPosition: "center",
          borderRadius:"20px" // Keep centered
        }}/>

        <div className="carousel-caption d-none d-md-block">
        <h5 className="text-dark ">First slide label</h5>
        <p className="text-dark ">Some representative placeholder content for the first slide.</p>
      </div>
    </div>
    <div className="carousel-item">
      <img src={img1} className="d-block mx-auto w-50 mb-5" 
        alt="..." 
        style={{ 
          height: "300px",
                 // Set fixed height
          objectFit: "cover",     // Cover entire area (will crop if needed)
          objectPosition: "center",
          borderRadius:"20px" // Keep centered
        }}/>
    </div>
    <div className="carousel-item">
      <img src={img2} className="d-block mx-auto w-50 mb-5" 
        alt="..." 
        style={{ 
          height: "300px",
                 // Set fixed height
          objectFit: "cover",     // Cover entire area (will crop if needed)
          objectPosition: "center",
          borderRadius:"20px" // Keep centered
        }}/>
    </div>
    <div className="carousel-item">
      <img src={img4} className="d-block mx-auto w-50 mb-5" 
        alt="..." 
        style={{ 
          height: "300px",
                 // Set fixed height
          objectFit: "cover",     // Cover entire area (will crop if needed)
          objectPosition: "center",
          borderRadius:"20px" // Keep centered
        }}/>
    </div>
    <div className="carousel-item">
      <img src={img5} className="d-block mx-auto w-50 mb-5" 
        alt="..." 
        style={{ 
          height: "300px",
                 // Set fixed height
          objectFit: "cover",     // Cover entire area (will crop if needed)
          objectPosition: "center",
          borderRadius:"20px" // Keep centered
        }}/>
    </div>
  </div>

  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev" >
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>

  
</div>

    </>)
}

export default Carousel