import { useState } from "react";
import { usePremieres } from "../hooks/useKinopoisk";
import FilmCard from "./FilmCard";

const MONTHS = [
  { value: "JANUARY",   label: "Январь"   },
  { value: "FEBRUARY",  label: "Февраль"  },
  { value: "MARCH",     label: "Март"     },
  { value: "APRIL",     label: "Апрель"   },
  { value: "MAY",       label: "Май"      },
  { value: "JUNE",      label: "Июнь"     },
  { value: "JULY",      label: "Июль"     },
  { value: "AUGUST",    label: "Август"   },
  { value: "SEPTEMBER", label: "Сентябрь" },
  { value: "OCTOBER",   label: "Октябрь"  },
  { value: "NOVEMBER",  label: "Ноябрь"   },
  { value: "DECEMBER",  label: "Декабрь"  },
];

const now = new Date();
const CURRENT_YEAR  = now.getFullYear();
const CURRENT_MONTH = MONTHS[now.getMonth()].value;
const YEARS = [2023, 2024, 2025, 2026];

export default function PremiereSection() {
  const [year,  setYear]  = useState(CURRENT_YEAR);
  const [month, setMonth] = useState(CURRENT_MONTH);

  const { data: films, loading, error } = usePremieres(year, month);

  return (
    <div>
      <div className="toolbar">
        <span className="toolbar-title">Премьеры</span>
        <div className="filters">
          <select className="sel" value={year} onChange={(e) => setYear(Number(e.target.value))}>
            {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
          <select className="sel" value={month} onChange={(e) => setMonth(e.target.value)}>
            {MONTHS.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
          </select>
        </div>
      </div>

      {loading && <p className="state-text">Загрузка...</p>}
      {error   && <p className="state-text err">{error}</p>}

      {!loading && !error && (
        <div className="grid">
          {films.map((film) => (
            <FilmCard
              key={film.kinopoiskId ?? film.filmId ?? film.nameRu}
              film={film}
            />
          ))}
        </div>
      )}
    </div>
  );
}
