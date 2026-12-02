function SearchBar({ search, setSearch }) {
    return (
        <input
            type="search"
            className="search-bar"
            placeholder="Search articles..."
            aria-label="Search articles"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
        />
    );
}

export default SearchBar;