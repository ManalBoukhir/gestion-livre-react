import { useState } from "react";
import BookList from "../components/booklist"; 
import SearchBar from "../components/searchbar";
function HomePage(props){
    const [search,setSearch]=useState("");
    const [genre,setGenre]=useState("Tous");
    const filtrebook=props.books.filter((book)=>{
        const searchTitle=book.titre.toLowerCase().includes(search.toLowerCase());
        const filtredGenre=genre==="Tous"||book.genre===genre;
        return searchTitle && filtredGenre;
    })
    const genres=["Tous",...new Set(props.books.map((book) => book.genre))];

return(
    <div>
        <h1>Bibliothèque de livres</h1>
        <SearchBar search={search} setSearch={setSearch}/>
        <label>Genre:</label>
        <select value={genre} onChange={e=>setGenre(e.target.value)}>
            {genres.map((g,index)=>(
                <option key={index} value={g}>
                    {g}
                </option>
            ))}
        </select>
        <BookList books={filtrebook}/>
    </div>
);
}
export default HomePage;