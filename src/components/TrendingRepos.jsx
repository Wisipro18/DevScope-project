function TrendingRepos({repos}){

const trending = [...repos]
.sort((a,b)=> b.forks_count - a.forks_count)
.slice(0,3);

return(

<div className="trendingSection">

<h2>Trending Repositories</h2>

<div className="repoGrid">

{trending.map(repo=>(
<div key={repo.id} className="repoCard">

<h3>{repo.name}</h3>

<p>{repo.description}</p>

<div className="repoStats">
⭐ {repo.stargazers_count} | 🍴 {repo.forks_count}
</div>

</div>
))}

</div>

</div>

);

}

export default TrendingRepos;