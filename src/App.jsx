import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";
import RepoCard from "./components/RepoCard";
import Loading from "./components/Loading";
import ErrorMessage from "./components/ErrorMessage";
import LanguageChart from "./components/LanguageChart";
import ThemeToggle from "./components/ThemeToggle";
import TrendingRepos from "./components/TrendingRepos";
import "./App.css";

function App(){

const [user,setUser] = useState(null);
const [repos,setRepos] = useState([]);
const [allRepos,setAllRepos] = useState([]);
const [loading,setLoading] = useState(false);
const [error,setError] = useState("");
const [theme,setTheme] = useState("dark");

useEffect(()=>{
document.body.className = theme;
},[theme]);

const toggleTheme = ()=>{
setTheme(theme === "dark" ? "light" : "dark");
};

const fetchDeveloper = async(username)=>{

setLoading(true);
setError("");

try{

const userResponse = await fetch(`https://api.github.com/users/${username}`);

if (!userResponse.ok) {

  if (userResponse.status === 403) {
    throw new Error("🚫 API limit reached. Try again later.");
  }

  if (userResponse.status === 404) {
    throw new Error("Developer not found");
  }

  throw new Error("Something went wrong");
}

const userData = await userResponse.json();

const repoResponse = await fetch(`https://api.github.com/users/${username}/repos`);

// 👇 RIGHT HERE
if (!repoResponse.ok) {

  if (repoResponse.status === 403) {
    throw new Error("🚫 API limit reached. Try again later.");
  }

  throw new Error("Failed to fetch repositories");
}


const repoData = await repoResponse.json();

const sortedRepos = repoData
.sort((a,b)=> b.stargazers_count - a.stargazers_count)
.slice(0,5);

setUser(userData);
setRepos(sortedRepos);
setAllRepos(repoData);

}catch(err){

setError(err.message);
setUser(null);
setRepos([]);
setAllRepos([]);

}finally{
setLoading(false);
}

};

return(

<div className="app">

<div className="topBar">
<h1 className="title">DevScope</h1>
<ThemeToggle toggleTheme={toggleTheme} theme={theme}/>
</div>

<SearchBar onSearch={fetchDeveloper}/>

{loading && <Loading/>}

{error && <ErrorMessage message={error}/>}

{user && (
<>
<ProfileCard user={user} repos={allRepos}/>

<LanguageChart repos={allRepos}/>

<h2 className="repoTitle">Top Repositories</h2>

<div className="repoGrid">
{repos.map(repo=>(
<RepoCard key={repo.id} repo={repo}/>
))}
</div>

<TrendingRepos repos={allRepos}/>

</>
)}

</div>

);

}

export default App;