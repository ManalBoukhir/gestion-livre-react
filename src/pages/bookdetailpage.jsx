import { useParams,Link } from "react-router-dom";
function BookDetailPage(props){
    const {id}=useParams();
    const book=props.books.find(b=>
        b.id===Number(id)
    );
    if( !book){
        return <p>livre introuvable</p>
    }
    return (
        <div>
            <h1>{book.titre}</h1>
            <p>{book.auteur} . {book.annee} . {book.genre}</p>
            <Link to="/">Retour</Link>
            {" | "}
            <Link to={`/books/${book.id}/edit`}>Modifier</Link>
        </div>
    );

}
export default BookDetailPage;