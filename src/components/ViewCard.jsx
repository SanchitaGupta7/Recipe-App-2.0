import { useDispatch } from "react-redux";
import { removeRecipe } from "../features/recipe/recipeSlice";
import { useNavigate } from "react-router-dom";

export default function ViewCard({recipe}) {
    const dispatch=useDispatch();
    const navigate = useNavigate(); 
    const handleRemoveRecipe=(id)=>{
        dispatch(removeRecipe(id));
        navigate("/saved");
    }
  return (
    <>
    <div className="hero py-16 bg-base-200 ">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <img
      src={recipe.imageUrl}
      className="max-w-sm rounded-lg shadow-2xl"
    />
    <div>
      <h1 className="text-5xl font-bold">{recipe.name}</h1>
      <p className="py-6">{recipe.instructions}</p>
      <button className="btn btn-error" onClick={()=>{handleRemoveRecipe(recipe.id)}}>&#128465; Unsave Recipe</button>
    </div>
  </div>
  </div>
  <div className="h-0.5 w-full bg-gray-200"></div>
</>
  )
}