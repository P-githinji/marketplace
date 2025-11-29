import Footer from '../components/footer.jsx'


function About(){
    return(<>

<div>
            <nav className="navbar bg-dark border-bottom border-body w-100"  data-bs-theme="dark">
                <div className="container-fluid">
                <h3 className="fs-4 text-body-secondary mb-0 d-none d-lg-block">Campo market</h3>
               

                <ul className="nav nav-pills justify-content-end ">
                    
                    <li className="nav-item">
                        <a className="nav-link active  me-3 " aria-current="page" href="/">Home</a>
                        </li>
                        </ul>
                        </div>
                        </nav>

</div>

<div className="p-3 mb-2 bg-dark text-white">

   <div >
        <h2 className="text-center fs-3 fw-bold mt-4 "><u>INTRODUCTION</u></h2>
        <p className="text-center fs-5 ">Welcome to University Marketplace — the easiest way to buy and sell items on campus.<br></br>
         Our mission is to make trading simple, safe, and fast for students.</p>
    </div>

    <div className="text-center mt-5 ">
        <h2 className="text-center fs-3  fw-bold mb-4"><u>HOW IT WORKS</u></h2>
        <ul className="list-group d-inline-block text-start fs-5" >
            <li  >Create account</li>
            <li >login to the market</li>
            <li >Buy or sell items directly from your dashboard</li>
            </ul>
    </div>


    <div className="text-center mt-5 ">
        <h2 className="text-center fs-3 fw-bold mb-4"><u>VALUES</u></h2>
       
            <ul className="list-group d-inline-block text-start fs-5">
<li >Security measures (e.g., verified users, secure payments).</li>
<li >Easy-to-use interface.</li>
<li > Reliable: Fast and easy way to find items you need.</li>
<li >Convenient: All your campus trading needs in one platform.</li>

            </ul>
       
    </div>

</div>


    
<Footer />
    </>);
}
export default About;