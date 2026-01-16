import "../css/body.css"
import React from "react";
// import GenRecipe from "../AI/GenAI.js"
import GenChef from "./GenChef.jsx"
import IngredientsList from "./IngredientsList.jsx";

export default function Body(){

    const [ingredients,setIngredients]=React.useState([]);
    const [recipe,setRecipe]=React.useState("");
    // const [dark,setDark]=React.useState(false);

    // function changeBackGround(){
    //     setDark(prev=>!prev)
    // }

    async function GetRecipes() {
    const res=await fetch("http://localhost:3001/api/recipe",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({ingredientsList:ingredients})
    })
   const newRes=await res.json()
   setRecipe(newRes)
  }

    function AddIngredients(formData){
        const newIngredient=formData.get("newIngre");
        if (!newIngredient.trim()) {
            alert("Recipe name cannot be empty");
    }else{
        setIngredients(prev=>[...prev,newIngredient])
    }
    }

    // async function getRecipe(){
    //     const newRes=await GenRecipe(ingredients)
    //     setRecipe(newRes)
    // }
    return(
        <main >
        <form action={AddIngredients} className="add-ingredient-form">
            <input name="newIngre" type="text" placeholder="e.g. cheese, carrrot...." />
            <button>+ Add Ingredients</button>
        </form>
        {/* <button onClick={setDark}>Dark/Light Mode</button> */}
       {ingredients.length>0 && <IngredientsList getRecipe={GetRecipes} ingredients={ingredients}/>} 
        {recipe.recipe && <GenChef recipe={recipe}/>
        }
        </main>
    )
}