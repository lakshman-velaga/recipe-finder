import React, { useEffect, useState } from 'react'
import { fetchRecipes } from '../Utils/api'
import RecipeCard from '../Components/RecipeCard'
import Loader from '../Components/Loader'
import RecipeModal from '../Components/RecipeModal'
import SearchBar from '../Components/SearchBar'
import './Home.css'

const homeSections = [
  { title: 'Chicken Recipes', query: 'chicken' },
  { title: 'Soup Recipes', query: 'soup' },
  { title: 'Explore All Recipes', query: 'a' },
]

function RecipeGrid({ recipes, onSelect }) {
  return (
    <div className="recipe-grid">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.idMeal} recipe={recipe} selected={onSelect} />
      ))}
    </div>
  )
}

const Home = ({ resetHome }) => {
  const [sections, setSections] = useState(null)
  const [homeError, setHomeError] = useState(false)
  const [homeAttempt, setHomeAttempt] = useState(0)
  const [visibleCount, setVisibleCount] = useState(15)
  const [selectedRecipe, setSelectedRecipe] = useState(null)
  const [search, setSearch] = useState(null)
  const [result, setResult] = useState(null)

  const activeSearch = search?.home === resetHome ? search : null
  const activeResult = result?.search === activeSearch ? result : null

  useEffect(() => {
    const controller = new AbortController()
    Promise.all(homeSections.map(({ query }) => fetchRecipes(query, controller.signal)))
      .then((data) => {
        if (!controller.signal.aborted) setSections(data)
      })
      .catch(() => {
        if (!controller.signal.aborted) setHomeError(true)
      })

    return () => controller.abort()
  }, [homeAttempt])

  useEffect(() => {
    if (!activeSearch) return
    const controller = new AbortController()
    fetchRecipes(activeSearch.query, controller.signal)
      .then((recipes) => {
        if (!controller.signal.aborted) setResult({ search: activeSearch, recipes })
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ search: activeSearch, error: true })
      })
    return () => controller.abort()
  }, [activeSearch])

  function startSearch(query) {
    setSearch({ query: query.trim(), home: resetHome })
  }

  function retryHome() {
    setHomeError(false)
    setHomeAttempt((attempt) => attempt + 1)
  }

  return (
    <div className="home-container">
      <SearchBar key={resetHome} onSearch={startSearch} onClear={() => setSearch(null)} />
      {activeSearch ? (
        <section className="section">
          <h2>Search results for “{activeSearch.query}”</h2>
          {!activeResult ? <Loader /> : activeResult.error ? (
            <>
              <p role="alert">Could not load search results.</p>
              <button type="button" onClick={() => startSearch(activeSearch.query)}>Retry search</button>
            </>
          ) : activeResult.recipes.length ? (
            <RecipeGrid recipes={activeResult.recipes} onSelect={setSelectedRecipe} />
          ) : <p role="status">No recipes found.</p>}
        </section>
      ) : homeError ? (
        <>
          <p role="alert">Could not load featured recipes.</p>
          <button type="button" onClick={retryHome}>Retry featured recipes</button>
        </>
      ) : sections ? homeSections.map(({ title }, index) => {
        const recipes = sections[index]
        const isExplore = index === homeSections.length - 1
        return (
          <section className="section" key={title}>
            <h2>{title}</h2>
            <RecipeGrid recipes={recipes.slice(0, isExplore ? visibleCount : 6)} onSelect={setSelectedRecipe} />
            {isExplore && visibleCount < recipes.length && (
              <button type="button" className="load-more" onClick={() => setVisibleCount((count) => count + 6)}>
                Show More
              </button>
            )}
          </section>
        )
      }) : <Loader />}

      {selectedRecipe && <RecipeModal recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />}
    </div>
  )
}

export default Home
