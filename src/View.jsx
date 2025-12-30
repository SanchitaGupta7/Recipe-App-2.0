import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ViewCard from "./components/ViewCard";

export default function View() {
    const { id } = useParams();
    const recipes=useSelector((state)=>state.recipes);
    const recipe= recipes.find(function(recipe) {return recipe.id === id;});
    return (
        <>
            <Navbar/>
            <ViewCard recipe={recipe}/>
            <Footer/>
        </>
  )
}