function Footer(){
const currentYear= new Date().getFullYear();

    return(<>
    <footer className="text-center text-bg-secondary py-3">
        @{currentYear } UNIVERSITY MARKETPLACE.ALL RIGHTS RESERVED. 
    </footer>
    
    </>)

}
export default Footer;