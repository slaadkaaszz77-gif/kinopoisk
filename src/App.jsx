import { useState, useCallback } from "react";
import SearchBar from "./components/SearchBar";
import FilmGrid from "./components/FilmGrid";
import PremiereSection from "./components/PremiereSection";

export default function App() {
  const [searchResults, setSearchResults] = useState([]);
  const [view, setView] = useState("premieres");

  const handleResults = useCallback((films) => {
    setSearchResults(films);
    setView("search");
  }, []);

  const handleClear = useCallback(() => {
    setView("premieres");
    setSearchResults([]);
  }, []);

  return (
    <div className="app">
      <header className="header">
        <span className="logo">🎬 КиноПоиск</span>
        <SearchBar onResults={handleResults} onClear={handleClear} />
      </header>

      <main className="main">
        {view === "premieres"
          ? <PremiereSection />
          : <FilmGrid films={searchResults} />
        }
      </main>
    </div>
  );
}
