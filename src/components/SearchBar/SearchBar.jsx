import "./SearchBar.css";

function SearchBar({ search, onSearch }) {
  return (
    <div className="searchbar">
      <span className="searchbar-icon">🔍</span>
      <input
        className="searchbar-input"
        type="text"
        placeholder="Rechercher un utilisateur..."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />
      {search && (
        <button className="searchbar-clear" onClick={() => onSearch("")}>
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchBar;
