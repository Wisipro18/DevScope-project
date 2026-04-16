function RepoCard({repo}){

return(

<div className="repoCard">

<h3>{repo.name}</h3>

<p className="repoDesc">
{repo.description || "No description available"}
</p>

<div className="repoStats">

<span>⭐ {repo.stargazers_count}</span>
<span>🍴 {repo.forks_count}</span>
<span>{repo.language}</span>

</div>

<a
href={repo.html_url}
target="_blank"
rel="noreferrer"
className="repoLink"
>
View Repository
</a>

</div>

);

}

export default RepoCard;