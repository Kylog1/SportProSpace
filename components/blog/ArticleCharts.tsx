// Charts embedded in article bodies with a `{{wykres:id}}` line. Server-rendered
// SVG, one hue: the Polish series is navy-800, comparisons are navy-300.
// No <p> or <li> here, so the article typography rules don't reach inside.

interface Row {
  label: string;
  value: number;
  display: string;
  note?: string;
  highlight?: boolean;
}

interface Chart {
  title: string;
  subtitle: string;
  source: string;
  kind: "bar" | "dot";
  min: number;
  max: number;
  rows: Row[];
}

const CHARTS: Record<string, Chart> = {
  top5: {
    title: "Zawodnicy w pięciu czołowych ligach Europy",
    subtitle:
      "Liczba piłkarzy z co najmniej 1% minut w bieżącym sezonie. Pod nazwą kraju: średni udział w minutach i średnia wartość rynkowa.",
    source:
      "Dane: slajd Lecha Poznań, Lech Conference 2026. Wartość dla Norwegii bez Erlinga Haalanda: 17,0 mln €.",
    kind: "bar",
    min: 0,
    max: 34,
    rows: [
      { label: "Dania", value: 34, display: "34", note: "47% · 13,9 mln €" },
      { label: "Szwecja", value: 31, display: "31", note: "39% · 16,0 mln €" },
      { label: "Norwegia", value: 24, display: "24", note: "52% · 25,5 mln €" },
      { label: "Polska", value: 16, display: "16", note: "34% · 6,3 mln €", highlight: true },
    ],
  },
  odplyw: {
    title: "Uprawnieni zawodnicy i zawodniczki według kategorii wiekowej",
    subtitle:
      "Sezon 2023/2024. Wyróżnione: najliczniejsza kategoria (U12) i najstarsza (U19). Różnica wynosi 68%.",
    source:
      "Dane: slajd Szkoły Trenerów PZPN, Lech Conference 2026. Porównanie roczników w jednym sezonie, a nie śledzenie tych samych osób.",
    kind: "bar",
    min: 0,
    max: 40638,
    rows: [
      { label: "U10", value: 24336, display: "24 336" },
      { label: "U11", value: 30438, display: "30 438" },
      { label: "U12", value: 40638, display: "40 638", highlight: true },
      { label: "U13", value: 39150, display: "39 150" },
      { label: "U14", value: 34230, display: "34 230" },
      { label: "U15", value: 25751, display: "25 751" },
      { label: "U16", value: 20833, display: "20 833" },
      { label: "U17", value: 19310, display: "19 310" },
      { label: "U18", value: 15069, display: "15 069" },
      { label: "U19", value: 13010, display: "13 010", highlight: true },
    ],
  },
  trenerzy: {
    title: "Zmiany pierwszego trenera na klub w 2026 roku",
    subtitle: "Średnia liczba zmian przypadająca na jeden klub ligi.",
    source:
      "Dane: slajd Lecha Poznań, Lech Conference 2026. Ekstraklasa: 19 zmian w 18 klubach; dla ligi norweskiej liczba zmian jest przybliżona.",
    kind: "bar",
    min: 0,
    max: 1.06,
    rows: [
      { label: "Polska", value: 1.06, display: "1,06", highlight: true },
      { label: "Dania", value: 0.58, display: "0,58" },
      { label: "Norwegia", value: 0.5, display: "0,50" },
      { label: "Szwecja", value: 0.44, display: "0,44" },
    ],
  },
  intensywnosc: {
    title: "Dystans w wysokim tempie (20-25 km/h) na 90 minut",
    subtitle:
      "W metrach. Pod nazwą ligi: średnia wieku zawodników. Skala zaczyna się od 540 m i kończy na 640 m.",
    source:
      "Dane: slajd Lecha Poznań, Lech Conference 2026. Dystanse odczytane z wykresu.",
    kind: "dot",
    min: 540,
    max: 640,
    rows: [
      { label: "Norwegia", value: 634, display: "634", note: "26,2 lat" },
      { label: "Holandia", value: 619, display: "619", note: "25,4 lat" },
      { label: "Dania", value: 614, display: "614", note: "24,9 lat" },
      { label: "Szwecja", value: 605, display: "605", note: "26,1 lat" },
      { label: "Czechy", value: 600, display: "600", note: "26,6 lat" },
      { label: "Belgia", value: 591, display: "591", note: "25,2 lat" },
      { label: "Polska", value: 547, display: "547", note: "27,5 lat", highlight: true },
    ],
  },
};

function Mark({ chart, row }: { chart: Chart; row: Row }) {
  const percent = ((row.value - chart.min) / (chart.max - chart.min)) * 100;
  const fill = row.highlight ? "fill-navy-800" : "fill-navy-300";

  if (chart.kind === "dot") {
    return (
      <svg aria-hidden="true" className="h-3 w-full overflow-visible">
        <line x1="0" x2="100%" y1="6" y2="6" className="stroke-navy-100" />
        <circle cx={`${percent}%`} cy="6" r="6" className={fill} />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className="h-3 w-full">
      <rect width={`${percent}%`} height="12" rx="4" className={fill} />
      <rect width="4" height="12" className={fill} />
    </svg>
  );
}

export function ArticleChart({ id }: { id: string }) {
  const chart = CHARTS[id];
  if (!chart) return null;

  return (
    <figure className="my-8 rounded-xl border border-navy-100 p-4 sm:p-6">
      <figcaption>
        <div className="text-[15px] font-semibold leading-snug text-navy-950">
          {chart.title}
        </div>
        <div className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
          {chart.subtitle}
        </div>
      </figcaption>

      <div className="mt-5 space-y-3">
        {chart.rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-[104px_1fr_52px] items-center gap-3 sm:grid-cols-[132px_1fr_56px]"
          >
            <div className="leading-tight">
              <div
                className={`text-[13px] text-navy-950 ${row.highlight ? "font-semibold" : ""}`}
              >
                {row.label}
              </div>
              {row.note && (
                <div className="text-[11.5px] text-muted-foreground">{row.note}</div>
              )}
            </div>
            <Mark chart={chart} row={row} />
            <div
              className={`text-right text-[13px] tabular-nums text-navy-950 ${row.highlight ? "font-semibold" : ""}`}
            >
              {row.display}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 border-t border-navy-100 pt-3 text-[12px] leading-relaxed text-muted-foreground">
        {chart.source}
      </div>
    </figure>
  );
}
