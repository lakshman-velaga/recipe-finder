import React from 'react'
import './styles/RecipeCard.css'

const RecipeCard = ({recipe,selected}) => {
  return (
    <button type='button' className='recipe-card' onClick={()=>selected(recipe)}>
      <img src={recipe.strMealThumb} alt=''/>
      <span className="recipe-name">{recipe.strMeal}</span>
      <span>{recipe.strCategory}</span>
    </button>
  )
}

export default RecipeCard
