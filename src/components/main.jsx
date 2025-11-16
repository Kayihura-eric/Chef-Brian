import React from "react";
import IngredientList from "./IngredientList";
import ClaudeRecipe from "./ClaudeRecipe";
export default function Main(){
    const [ingredients,setIngredients]=React.useState(["yams","cassava","tomatoes","vegetables"]);
    const[recipeShown, setRecipeShown] =React.useState(false);
    // const ingredientsList=ingredients.map(ingredient=>(
    //     <li key={ingredient}>{ingredient}</li>
    // ))
    function handleClick(formData){
        const newIngredient=formData.get("ingredient");
        setIngredients(previngredient=>[...previngredient,newIngredient])
    }
    function getRecipe(){
        setRecipeShown(prevRecipe=>!prevRecipe);
    }
    return(
        <main>
            <form action={handleClick} className="add-ingredient-form">
                <input type="text" className="ingredient" name="ingredient" id="ingredient" placeholder="e.g: oregano" />
                <button className="add-ingredient-btn">Add ingredient</button>
            </form>
            {/* <h2 className="ingredient-title">Ingredients on hand:</h2>
            <ul className="ingredient-ul">{ingredientsList}</ul> */}
            {/* {ingredients.length > 3 && <section className="ingredient-section">
            <div className="contents-recipe">
                <h4 className="recipe-title">Ready for a recipe?</h4>
                <p>Generate a recipe from your list of ingredients</p>
                </div> 
                <button onClick={getRecipe} className="recipe-btn">Get a recipe</button>
            </section>} */}
            {ingredients.length > 3 &&<IngredientList ingredients={ingredients} getRecipe={getRecipe} />}
            {recipeShown && <ClaudeRecipe />}
           {/* {recipeShown && <h1>lists of suggested recipe !</h1>} */}
        </main>
    )
}