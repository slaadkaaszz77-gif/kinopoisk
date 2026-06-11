import axios from "axios";

const api = axios.create({
  baseURL: "https://kinopoiskapiunofficial.tech/api",
  headers: {
    "X-API-KEY": import.meta.env.VITE_KINOPOISK_API_KEY ?? "",
    accept: "application/json",
  },
});

// Глобальный перехватчик ошибок
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message || error.message || "Ошибка запроса";
    return Promise.reject(new Error(message));
  }
);

/** Получить список премьер за указанный месяц */
export const getPremieres = async (year = 2025, month = "JANUARY") => {
  const { data } = await api.get("/v2.2/films/premieres", {
    params: { year, month },
  });
  return data.items ?? [];
};

/** Поиск фильмов по ключевому слову */
export const searchFilms = async (keyword, page = 1) => {
  const { data } = await api.get("/v2.1/films/search-by-keyword", {
    params: { keyword, page },
  });
  return {
    films: data.films ?? [],
    total: data.searchFilmsCountResult ?? 0,
  };
};

/** Получить детальную информацию о фильме по ID */
export const getFilmById = async (id) => {
  const { data } = await api.get(`/v2.2/films/${id}`);
  return data;
};

export default api;
