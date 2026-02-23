import { useState } from "react";
import { IngredientList } from "./IngredientList"
import { Recipe } from "./Recipe"
import { getRecipeFromMistral } from "../ai";

export function Main() {

    const [ingredientList, setIngredientList] = useState([]);

    const [recipe, setRecipe] = useState("");

    function addIngredient(formData) {
        const newIngredient = formData.get("ingredient");
        if (newIngredient?.length) {
            setIngredientList(oldList => [...oldList, newIngredient]);
        }
    }

    async function getRecipe() {
        const generatedRecipe = await getRecipeFromMistral(ingredientList);
        setRecipe(generatedRecipe);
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
            {recipe ? <Recipe recipe={recipe} /> : null}

        </main>
    );
}