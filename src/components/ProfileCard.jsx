function ProfileCard({user,repos}){

const repoCount = user.public_repos;
const followers = user.followers;

const tags = [];

if(repoCount > 40) tags.push("🔥 Code Machine");
if(followers > 500) tags.push("⭐ Community Favorite");
if(repoCount > 10 && repoCount < 40) tags.push("⚡ Active Builder");
if(followers < 50) tags.push("🌱 Rising Developer");

let summary = "This developer is beginning their journey.";

if(repoCount > 40 && followers > 500)
summary = "Highly active open-source contributor with strong community influence.";

else if(repoCount > 20)
summary = "Consistent builder with solid project activity.";

return(

<div className="profileCard">

<img src={user.avatar_url} alt="avatar" className="avatar"/>

<h2>{user.name || user.login}</h2>

<p className="bio">{user.bio}</p>

<div className="stats">

<div>
<span>Followers</span>
<strong>{user.followers}</strong>
</div>

<div>
<span>Following</span>
<strong>{user.following}</strong>
</div>

<div>
<span>Repos</span>
<strong>{user.public_repos}</strong>
</div>

</div>

<div className="tags">

{tags.map(tag=>(
<span key={tag} className="tag">{tag}</span>
))}

</div>

<div className="summaryBox">

<strong>DevScope Insight:</strong>
<p>{summary}</p>

</div>

</div>

);

}

export default ProfileCard;