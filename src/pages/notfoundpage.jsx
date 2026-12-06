import { Link } from "react-router-dom";
function NotFoundPage(){
    return(
        <div>
            <h1>404</h1>
            <p>Page introuvable</p>
            <Link to="/">Retour a l'acceuil</Link>
        </div>
    );
}
export default NotFoundPage;