import {Link } from "react-router-dom";
import BookForm from "../components/bookform";
function AddBookPage(props){
    function handleAdd(data){
        props.addBook(data);
    }
    return(
        <div>
            <h1>Ajouter un livre</h1>
            <BookForm initialValues={{titre: "",auteur: "",annee: "",genre: "Roman"}} onSubmit={handleAdd} submitLabel="Ajouter"/>
            <Link to="/">Retour à l'accueil</Link>
    </div>
  );
}
export default AddBookPage;