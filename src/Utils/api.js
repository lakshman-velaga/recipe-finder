export async function fetchRecipes(query = '', signal) {
  const url = new URL('https://www.themealdb.com/api/json/v1/1/search.php')
  url.searchParams.set('s', query)
  const timeout = AbortSignal.timeout(10000)
  const response = await fetch(url, {
    cache: 'no-store',
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  })

  if (!response.ok) {
    throw new Error('Could not load recipes.')
  }

  const { meals } = await response.json()
  if (meals === null) return []
  if (!Array.isArray(meals)) throw new Error('Unexpected recipe response.')
  return meals
}
