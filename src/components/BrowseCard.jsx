import { useState,useEffect } from "react";
import { useDispatch } from "react-redux";
import { addRecipe } from "../features/recipe/recipeSlice";

export default function BrowseCard() {
  const [recipe, setRecipe] = useState({});
  const [dataIsLoaded, setDataIsLoaded] = useState(false);
  const dispatch=useDispatch();
  const getRecipe=()=>{
    setDataIsLoaded(false);
    fetch("https://www.themealdb.com/api/json/v1/1/random.php")
      .then((res) => res.json())
      .then((json) => {
        setRecipe(json.meals[0]);
        setDataIsLoaded(true);
      });
  };
  useEffect(() =>{getRecipe()} , []);
  
  const handleAddRecipe=(recipe)=>{
    dispatch(addRecipe({
      id:recipe.idMeal,
      name:recipe.strMeal,
      imageUrl:recipe.strMealThumb,
      instructions:recipe.strInstructions,
    }));
    getRecipe();
  }

  if(!dataIsLoaded) {
      return (<h1>Please wait some time....</h1>);
  }
  return (
    <>
    <div className="hero bg-base-200 py-20">
  <div className="hero-content flex-col lg:flex-row">
    <img
      src={recipe.strMealThumb}
      className="max-w-sm rounded-lg shadow-2xl"
    />
    <div>
      <h1 className="text-5xl font-bold">{recipe.strMeal}</h1>
      <p className="py-6">{recipe.strInstructions}</p>
      <button className="btn btn-accent mr-7 text-md" onClick={()=>handleAddRecipe(recipe)}>&hearts; Save Recipe</button>
      <button className="btn btn-error text-md" onClick={()=>{getRecipe()}}>&rarr; Next Recipe</button>
    </div>
  </div>
  <br/>
  </div>
  <div className="h-0.5 w-full bg-gray-200"></div>
  </>
  )
}