export default function IngredientList(props){
        const ingredientsList=props.ingredients.map(ingredient=>(
        <li key={ingredient}>{ingredient}</li>
    ))
    return(
        <>
        <section>
         <h2 className="ingredient-title">Ingredients on hand:</h2>
         <ul className="ingredient-ul">{ingredientsList}</ul>
         {props.ingredients.length> 3 &&<section className="ingredient-section">
            <div className="contents-recipe">
                <h4 className="recipe-title">Ready for a recipe?</h4>
                <p>Generate a recipe from your list of ingredients</p>
                </div> 
                <button onClick={props.getRecipe} className="recipe-btn">Get a recipe</button>
            </section>}
            </section>
            </>
    )
}