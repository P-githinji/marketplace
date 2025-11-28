import { useNavigate }  from "react-router-dom";

function NavDash(){
const navigate = useNavigate()
  
const handleLogout = () => {
    navigate('/')
}

    return(<>

<div>
    <nav className="navbar navbar-expand-lg bg-dark border-bottom border-body w-100" data-bs-theme="dark">
        <div className="container-fluid">
            <h3 className="fs-4 text-body-secondary mb-0 d-none d-lg-block">Campo market</h3>
            
            {/* Hamburger toggle button for mobile */}
            <button 
                className="navbar-toggler" 
                type="button" 
                data-bs-toggle="collapse" 
                data-bs-target="#navbarContent" 
                aria-controls="navbarContent" 
                aria-expanded="false" 
                aria-label="Toggle navigation"
            >
                <span className="navbar-toggler-icon"></span>
            </button>

            {/* Collapsible content */}
            <div className="collapse navbar-collapse" id="navbarContent">
                <ul className="navbar-nav ms-auto align-items-lg-center">
                    <li className="nav-item my-2 my-lg-0">
                        <a className="nav-link active" aria-current="page" href="#">DashBoard</a>
                    </li>
                    <li className="nav-item my-2 my-lg-0">
                        <a className="nav-link active" aria-current="page" href="/buy">Buy</a>
                    </li>
                    <li className="nav-item my-2 my-lg-0">
                        <a className="nav-link active" aria-current="page" href="/sellpage">Sell</a>
                    </li>
                    <li className="nav-item my-2 my-lg-0">
                        <button type="button" className="btn btn-outline-warning w-100" onClick={handleLogout}>
                            Logout
                        </button>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
</div>

    </>)
}
export default NavDash;