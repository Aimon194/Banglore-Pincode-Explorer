function RecentSearches({ searches, onSearchClick }) {
  if (searches.length === 0) {
    return null
  }

  return (
    <div className="recent-searches">
      <h4>Recent Searches</h4>
      <div className="recent-searches-list">
        {searches.map((term, index) => (
          <button key={index} className="recent-search-chip" onClick={() => onSearchClick(term)}>
            {term}
          </button>
        ))}
      </div>
    </div>
  )
}

export default RecentSearches
