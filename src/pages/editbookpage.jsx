import { Link, useParams } from "react-router-dom";
import BookForm from "../components/bookform";
function EditBookPage(props) {
  const { id } = useParams();
  const book = props.books.find((b) => 
    b.id === Number(id)
  );
  if (!book) {
    return <p>Livre introuvable</p>;
  }
  function handleUpdate(data) {
    props.updateBook(book.id, data);
  }
  return (
    <div>
      <h1>Modifier un livre</h1>
      <BookForm initialValues={book} onSubmit={handleUpdate} submitLabel="Enregistrer"/>
      <Link to={`/books/${book.id}`}>
        Retour aux détails
      </Link>
    </div>
  );
}
export default EditBookPage;