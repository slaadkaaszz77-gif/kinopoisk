import { memo } from "react";
import FilmCard from "./FilmCard";

function FilmGrid({ films }) {
  if (!films?.length) {
    return (
      <div className="empty">
        <p>Ничего не найдено</p>
      </div>
    );
  }

  return (
    <div className="grid">
      {films.map((film) => (
        <FilmCard
          key={film.filmId ?? film.kinopoiskId ?? film.nameRu}
          film={film}
        />
      ))}
    </div>
  );
}

export default memo(FilmGrid);
