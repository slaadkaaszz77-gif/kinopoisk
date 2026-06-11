import { useState, useRef, useCallback } from "react";
import { searchFilms } from "../api/kinopoisk";

export default function SearchBar({ onResults, onClear }) {
  const [query,   setQuery]   = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  const handleSearch = useCallback(async (e) => {
    e?.preventDefault();
    const q = query.trim();
    if (!q) return;
    setLoading(true);
    try {
      const { films } = await searchFilms(q);
      onResults(films);
    } catch {
      onResults([]);
    } finally {
      setLoading(false);
    }
  }, [query, onResults]);

  const handleClear = useCallback(() => {
    setQuery("");
    onClear();
    inputRef.current?.focus();
  }, [onClear]);

  return (
    <form className="search" onSubmit={handleSearch}>
      <div className="search-wrap">
        <input
          ref={inputRef}
          type="search"
          className="search-input"
          placeholder="Поиск фильмов..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoComplete="off"
        />
        {query && (
          <button type="button" className="search-clear" onClick={handleClear}>✕</button>
        )}
      </div>
      <button type="submit" className="search-btn" disabled={loading || !query.trim()}>
        {loading ? "..." : "Найти"}
      </button>
    </form>
  );
}
