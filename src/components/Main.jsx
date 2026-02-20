import { useState } from "react";
import { IngredientList } from "./IngredientList"

export function Main() {

    const [ingredientList, setIngredientList] = useState([]);

    function addIngredient(formData) {
        const newIngredient = formData.get("ingredient");
        if (newIngredient?.length) {
            setIngredientList(oldList => [...oldList, newIngredient]);
        }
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
            {ingredientList.length ? <IngredientList ingredientList={ingredientList}/> : null}
        </main>
    );
}