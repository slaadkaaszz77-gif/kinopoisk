import { memo } from "react";

function FilmCard({ film }) {
  const title  = film.nameRu || film.nameEn || film.nameOriginal || "Без названия";
  const poster = film.posterUrlPreview || film.posterUrl || null;

  return (
    <div className="card">
      <div className="card-poster">
        {poster
          ? <img src={poster} alt={title} loading="lazy" />
          : <div className="card-no-poster">🎬</div>
        }
      </div>
      <p className="card-title">{title}</p>
    </div>
  );
}

export default memo(FilmCard);
