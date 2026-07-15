
interface searchBarProps{
    searchValue:string,
    setSearchValue:(value:string)=>void
}
const SearchBar=({searchValue,setSearchValue}:searchBarProps)=>{
    return(
        <>
         <input type="text" onChange={(e)=>setSearchValue(e.target.value)} value={searchValue}/>
        </>
    )
}

export default SearchBar;