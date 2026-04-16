import { useState } from "react";
import debounce from "../utils/debounce";

function SearchBar({onSearch}){

const [value,setValue] = useState("");

const debouncedSearch = debounce((username)=>{
if(username.trim() !== ""){
onSearch(username);
}
},500);

const handleChange = (e)=>{

const username = e.target.value;
setValue(username);
debouncedSearch(username);

};

return(

<div className="searchContainer">

<input
type="text"
placeholder="Search GitHub developer..."
value={value}
onChange={handleChange}
className="searchInput"
/>

</div>

);

}

export default SearchBar;