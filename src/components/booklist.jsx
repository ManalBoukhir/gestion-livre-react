import BookCard from "./bookcard";
function BookList(props){
    const books=props.books;
    if (books.length===0){
        return (
            <p>Aucun livre trouve</p>
        );
    }
    return(
        <div className="book-list">
            {books.map(book=>(
               <BookCard key={book.id} book={book}/> 
            ))}
        </div>
    );
}
export default BookList;