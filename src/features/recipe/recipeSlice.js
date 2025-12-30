import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  recipes:[],
}

export const recipeSlice = createSlice({
  name: 'recipe',
  initialState,
  reducers: {
    addRecipe: (state, action) => {
      state.recipes.push(action.payload);
    },
    removeRecipe: (state, action) => {
      state.recipes=state.recipes.filter((recipe)=>recipe.id!=action.payload);
    },
  },
});

export const { addRecipe , removeRecipe } = recipeSlice.actions;
export default recipeSlice.reducer;