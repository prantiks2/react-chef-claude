import { useState } from "react";
import { IngredientList } from "./IngredientList"
import { Recipe } from "./Recipe"

export function Main() {

    const [ingredientList, setIngredientList] = useState([]);

    const [recipeShown, setRecipeShown] = useState(false);

    function addIngredient(formData) {
        const newIngredient = formData.get("ingredient");
        if (newIngredient?.length) {
            setIngredientList(oldList => [...oldList, newIngredient]);
        }
    }

    function getRecipe() {
        setRecipeShown(true);
    }

    return (
        <main>
            <form action={addIngredient} className="add-ingredient-form">
                <input 
                    type="text" 
                    aria-label="Add Ingredient"
                    placeholder="e.g. oregano"
                    name="ingredient"
                    />
                <button>Add Ingredient</button>
            </form>
            {ingredientList.length ? <IngredientList ingredientList={ingredientList} getRecipe={getRecipe}/> : null}
            {recipeShown ? <Recipe/> : null}

        </main>
    );
}