import { Link } from "react-router-dom";
function BookCard(props){
    const book=props.book;
    return(
        <div className="book-card">
            <h3>
                <Link to={`/books/${book.id}`}>{book.titre}</Link>
            </h3>
            <p>{book.auteur}{" "}{(book.annee)}{" "}{book.genre}</p>
        </div>
    );
}
export default BookCard;