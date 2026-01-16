import "../css/body.css"


export default function IngredientsList(props){
    
    const totalIngredientsList=props.ingredients.map(item=>(
        <li key={item}>{item}</li>
    ))
   
    return(
        <section>
        <h2>Ingredients on hand:</h2>
        <ul className="ingredients-list">
            {totalIngredientsList}
        </ul>
     {props.ingredients.length>2 && <div className="get-recipe-container">
            <div>
                 <h3>Ready for recipe?</h3>
                 <p>Generate a recipe from your list of ingredients.</p>
            </div>
            <button onClick={props.getRecipe}>Get a recipe</button>
        </div> }
        </section>
    )
}