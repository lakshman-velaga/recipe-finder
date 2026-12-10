import React, { useEffect, useRef } from 'react'

import './styles/RecipeModal.css'

const RecipeModal = ({recipe,onClose}) => {

  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const trigger = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      trigger?.focus()
    }
  }, [recipe])

  if (!recipe) return null
  
  const ingredients =[]

  for(let i=1;i<=20;i++){

    //Collect ingredients + measure
    const ingredient = recipe[`strIngredient${i}`]

    const measure=recipe[`strMeasure${i}`]

    if(ingredient && ingredient.trim() !==""){
      ingredients.push([measure?.trim(), ingredient.trim()].filter(Boolean).join(" "))
    } 
  }

  //split the instruction into clean bullet points

  const steps =recipe.strInstructions 
  ? recipe.strInstructions
  .split(/[.\n]/)
  .map((step)=>step.trim())
  .filter((step)=>step.length >3)
  :[]

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby="recipe-title"
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
    >

    <div className='modal-full' onClick={(e)=>e.stopPropagation()}>

        <button type='button' className='close-btn' aria-label='Close recipe' onClick={onClose}>
            x
        </button>

        {/* Both sections must be inside modal-body */}
        <div className='modal-body'>

            <div className='modal-image'>
                <img src={recipe.strMealThumb} alt=''/>
            </div>

            <div className='modal-details'>

                <h2 id="recipe-title">{recipe.strMeal}</h2>

                <p>
                    <strong>category:</strong>
                    {recipe.strCategory}
                </p>

                <p>
                    <strong>Area:</strong>
                    {recipe.strArea}
                </p>

                {ingredients.length > 0 && (
                    <div className='ingredients-section'>
                        <h3>Ingredients</h3>
                        <ul>
                            {ingredients.map((item,index)=>(
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {steps.length > 0 && (
                    <div className='instructions'>
                        <h3>Process:</h3>
                        <ol>
                            {steps.map((step,index)=>(
                                <li key={index}>{step}</li>
                            ))}
                        </ol>
                    </div>
                )}

                {recipe.strYoutube && (
                    <a href={recipe.strYoutube}
                       target='_blank'
                       rel="noreferrer"
                       className='youtube-link'>
                        Watch on Youtube.
                    </a>
                )}

            </div>

        </div>
    </div>
</dialog>
  )
}

export default RecipeModal
