import { useState, useEffect } from 'react'
import axios from 'axios'
import ResultCard from './components/ResultCard.jsx'
import RecentSearches from './components/RecentSearches.jsx'
import Spinner from './components/Spinner.jsx'
import './App.css'

function App() {
  const [searchInput, setSearchInput] = useState('')
  const [searchType, setSearchType] = useState('pincode') // 'pincode' or 'area'
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [hasSearched, setHasSearched] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  const [recentSearches, setRecentSearches] = useState(() => {
    const saved = localStorage.getItem('recentSearches')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
  }, [darkMode])

  function saveToRecentSearches(term) {
    // keep only last 5, remove duplicates so same term doesn't show twice
    const updated = [term, ...recentSearches.filter((item) => item !== term)].slice(0, 5)
    setRecentSearches(updated)
    localStorage.setItem('recentSearches', JSON.stringify(updated))
  }

  async function handleSearch(e) {
    e.preventDefault()
    setErrorMsg('')
    setResults([])

    const trimmedInput = searchInput.trim()

    if (trimmedInput === '') {
      setErrorMsg('Please enter something to search.')
      return
    }

    if (searchType === 'pincode' && !/^\d{6}$/.test(trimmedInput)) {
      setErrorMsg('Please enter a valid Bangalore pincode.')
      return
    }

    setLoading(true)
    setHasSearched(true)

    try {
      let response
      if (searchType === 'pincode') {
        response = await axios.get(`/api/pincode/${trimmedInput}`)
      } else {
        response = await axios.get(`/api/area/${trimmedInput}`)
      }
      setResults(response.data)
      saveToRecentSearches(trimmedInput)
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setErrorMsg('No results found. Try a different pincode or area name.')
      } else {
        setErrorMsg('Something went wrong. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  function handleRecentSearchClick(term) {
    setSearchInput(term)
    if (/^\d{6}$/.test(term)) {
      setSearchType('pincode')
    } else {
      setSearchType('area')
    }
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Bangalore Pincode Explorer</h1>
        <button className="dark-toggle-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </header>

      <main className="main-content">
        <form className="search-form" onSubmit={handleSearch}>
          <div className="search-type-toggle">
            <label>
              <input
                type="radio"
                name="searchType"
                value="pincode"
                checked={searchType === 'pincode'}
                onChange={() => setSearchType('pincode')}
              />
              Pincode
            </label>
            <label>
              <input
                type="radio"
                name="searchType"
                value="area"
                checked={searchType === 'area'}
                onChange={() => setSearchType('area')}
              />
              Area Name
            </label>
          </div>

          <div className="search-bar-row">
            <input
              type="text"
              className="search-input"
              placeholder={searchType === 'pincode' ? 'Enter 6 digit pincode e.g. 560001' : 'Enter area name e.g. Koramangala'}
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <button type="submit" className="search-btn">Search</button>
          </div>
        </form>

        {loading && <Spinner />}
        {errorMsg && <p className="error-text">{errorMsg}</p>}

        {!loading && !errorMsg && hasSearched && results.length === 0 && (
          <p className="error-text">No results found.</p>
        )}

        {!loading && results.length > 0 && (
          <div className="results-list">
            {results.map((item) => (
              <ResultCard key={item.pincode + item.area_name} data={item} />
            ))}
          </div>
        )}

        <RecentSearches searches={recentSearches} onSearchClick={handleRecentSearchClick} />
      </main>

      <footer className="app-footer">
        <p>Made for internship assignment - Bangalore Pincode Explorer</p>
      </footer>
    </div>
  )
}

export default App
