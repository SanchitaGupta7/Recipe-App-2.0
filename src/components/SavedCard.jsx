import { Link } from "react-router";

export default function SavedCard({recipe}) {
  return (
    <div className="card bg-base-100 w-90 shadow-sm">
  <figure className="h-60 overflow-hidden">
    <img src={recipe.imageUrl}/>
  </figure>
  <div className="card-body">
    <h2 className="card-title">{recipe.name}</h2>
    <p>{recipe.instructions.substring(0,190)}...</p>
    <div className="card-actions justify-end">
      <Link to={`/saved/${recipe.id}`} className="btn btn-primary">See more</Link>
    </div>
  </div>
</div>
  )
}