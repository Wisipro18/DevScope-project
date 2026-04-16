function LanguageChart({repos}){

const languageCount = {};

repos.forEach(repo=>{
if(repo.language){
languageCount[repo.language] =
(languageCount[repo.language] || 0) + 1;
}
});

const total = repos.length;

return(

<div className="chartContainer">

<h2>Language Usage</h2>

{Object.entries(languageCount).map(([lang,count])=>{

const percentage = ((count/total)*100).toFixed(0);

return(

<div key={lang} className="chartRow">

<span className="langLabel">{lang}</span>

<div className="bar">

<div
className="fill"
style={{width:`${percentage}%`}}
>
{percentage}%
</div>

</div>

</div>

);

})}

</div>

);

}

export default LanguageChart;