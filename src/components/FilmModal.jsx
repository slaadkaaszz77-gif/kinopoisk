import { useEffect } from "react";
import { useFilmDetails } from "../hooks/useKinopoisk";

export default function FilmModal({ film, onClose }) {
  // Пробуем оба возможных поля ID
  const id = film.kinopoiskId || film.filmId;
  const { film: details, loading } = useFilmDetails(id);

  // details приходит с описанием — используем его, пока грузится показываем данные карточки
  const data = details ?? film;
  const title = data.nameRu || data.nameEn || data.nameOriginal || "Без названия";
  const poster = data.posterUrl || data.posterUrlPreview;
  const rating = data.ratingKinopoisk ?? data.rating;

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>

        <button className="modal-close" onClick={onClose} aria-label="Закрыть">✕</button>

        <div className="modal-body">
          {/* Постер */}
          <div className="modal-poster">
            {poster
              ? <img src={poster} alt={title} />
              : <div className="no-img">🎬</div>
            }
          </div>

          {/* Инфо */}
          <div className="modal-info">
            <h2>{title}</h2>

            {data.nameOriginal && data.nameOriginal !== title && (
              <p className="original">{data.nameOriginal}</p>
            )}

            <div className="tags">
              {data.year       && <span>{data.year}</span>}
              {data.filmLength && <span>{data.filmLength} мин</span>}
              {rating          && <span className="tag-rating">⭐ {rating}</span>}
            </div>

            {data.genres?.length > 0 && (
              <p className="genres">
                {data.genres.map((g) => g.genre).join(" · ")}
              </p>
            )}

            {data.countries?.length > 0 && (
              <p className="countries">
                {data.countries.map((c) => c.country).join(", ")}
              </p>
            )}

            {/* Описание — появляется когда details загрузились */}
            {loading && <p className="hint">Загрузка...</p>}

            {data.description
              ? <p className="description">{data.description}</p>
              : !loading && <p className="hint">Описание недоступно</p>
            }

            {data.webUrl && (
              <a href={data.webUrl} target="_blank" rel="noreferrer" className="kp-link">
                Открыть на Кинопоиске →
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
