import { useState, useEffect, useCallback } from "react";
import { getPremieres, searchFilms, getFilmById } from "../api/kinopoisk";

/** Загружает список премьер при изменении year/month */
export function usePremieres(year, month) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const fetch = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await getPremieres(year, month);
        if (!cancelled) setData(result);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetch();
    return () => { cancelled = true; };
  }, [year, month]);

  return { data, loading, error };
}

/** Поиск фильмов по ключевому слову */
export function useSearch() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const search = useCallback(async (keyword) => {
    if (!keyword.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const { films } = await searchFilms(keyword);
      setResults(films);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  return { results, loading, error, search };
}

/** Детали одного фильма по ID */
export function useFilmDetails(id) {
  const [film, setFilm] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;

    const fetch = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await getFilmById(id);
        if (!cancelled) setFilm(result);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetch();
    return () => { cancelled = true; };
  }, [id]);

  return { film, loading, error };
}
