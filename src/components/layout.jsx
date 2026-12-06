import { Link } from "react-router-dom";
function Layout(){
    return(
        <nav>
            <Link to="/">Acceuil</Link>
            {" | "}
            <Link to="/books/new">Ajouter un livre</Link>
        </nav>
    );
}
export default Layout;