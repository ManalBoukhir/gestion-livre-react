function SearchBar(props){
    return(
        <div>
            <label>Rechercher</label>
            <input type="text" value={props.search} onChange={e=>props.setSearch(e.target.value)}/>
        </div>
    )
}
export default SearchBar;