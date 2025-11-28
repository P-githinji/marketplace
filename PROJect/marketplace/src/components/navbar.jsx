function NavBar(){
    return(
        <>
        <div>
            <nav className="navbar bg-dark border-bottom border-body w-100"  data-bs-theme="dark">
                <div className="container">
                <h3 className="fs-4 text-body-secondary mb-0 d-none d-lg-block">Campo market</h3>
               
               <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span className="navbar-toggler-icon"></span>
            </button>
              <div className="collapse navbar-collapse" id="navbarNav">

                <ul className="navbar-nav mt-4 align-items-center w-100 nav ">
                    
                    <li className="nav-item">
                        <a className="nav-link active   me-3 btn-outline-warning " aria-current="page" href="#">Home</a>
                        </li>
                    <li className="nav-item">
                         <a className="nav-link   me-3 btn-outline-warning" aria-current="page" href="About">About</a>
                    </li>
                    <li className="nav-item">
                         <a className="nav-link   me-3 btn-outline-warning" aria-current="page" href="signup">Signup</a>
                    </li>
                    <li className="nav-item">
                         <a className="nav-link   me-3 btn-outline-warning" aria-current="page" href="login">Login</a>
                    </li>
                </ul>

                  </div>
                </div>
            </nav>
        </div>
        </>
    )
}

export default NavBar;