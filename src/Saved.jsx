import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SavedCard from "./components/SavedCard";

export default function Saved() {
  const recipes=useSelector((state)=>state.recipes);
    if(!recipes[0]){
      return(
        <>
        <Navbar/>
        <h1 className="text-center mt-5 min-h-[65vh]">Please save a recipe!</h1>;
        <Footer/>
        </>
    )}
  return (
    <>
      <Navbar/>
      <div className="my-9 mx-6 flex flex-wrap justify-evenly gap-9">
        {recipes.map((recipe)=>(<SavedCard key={recipe.id} recipe={recipe}/>))}
      </div>
      <Footer/>
    </>
  )
}