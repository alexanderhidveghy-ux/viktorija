// Šípky k vchodom na fotke prístupu (public/shared/mapa.jpeg, 820 × 1024 px).
// Súradnice sú v pixeloch fotky. SVG sa škáluje a orezáva rovnako ako fotka pod ním,
// takže šípky sedia v pätičke, na stránke Kontakt aj po zväčšení na celú obrazovku.

export const ACCESS_PHOTO = "/shared/mapa.jpeg";

const W = 820;
const H = 1024;
const INK = "#1D0E22";
const CREAM = "#EEE3CE";

type Point = [number, number];

// `tip` = miesto vchodu, kam šípka ukazuje; `label` = stred štítku s nápisom.
// Posunúť šípku = prepísať tieto dve dvojice čísel.
const ENTRANCES: { text: string; tip: Point; label: Point }[] = [
    { text: "Vchod 1", tip: [612, 772], label: [612, 636] },
    // chodník popri ľavej stene tehlovej budovy (vpravo od loga), nie chodník pri budove SAP
    { text: "Vchod 2", tip: [341, 820], label: [341, 684] },
];

const PILL_H = 46;
const HEAD_LENGTH = 22;
const HEAD_HALF_WIDTH = 11;
const GAP = 16; // medzera medzi hrotom šípky a bodkou na vchode

type Props = {
    /** "cover" = fotka vypĺňa rámček a orezáva sa (object-cover), "contain" = celá fotka (zväčšenie). */
    fit?: "cover" | "contain";
    /** Ktorá časť fotky ostane pri orezaní viditeľná – musí sedieť s object-position fotky pod šípkami. */
    align?: "center" | "bottom";
    className?: string;
};

export default function AccessPhotoArrows({ fit = "cover", align = "center", className = "" }: Props) {
    return (
        <svg
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio={`xMid${align === "bottom" ? "YMax" : "YMid"} ${fit === "cover" ? "slice" : "meet"}`}
            className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
            aria-hidden="true"
        >
            {ENTRANCES.map(({ text, tip, label }) => {
                const dx = tip[0] - label[0];
                const dy = tip[1] - label[1];
                const length = Math.hypot(dx, dy) || 1;
                const ux = dx / length;
                const uy = dy / length;
                // hrot šípky kúsok pred vchodom, päta hrotu tam, kde končí čiara
                const point: Point = [tip[0] - ux * GAP, tip[1] - uy * GAP];
                const base: Point = [point[0] - ux * HEAD_LENGTH, point[1] - uy * HEAD_LENGTH];
                const head = [
                    point,
                    [base[0] - uy * HEAD_HALF_WIDTH, base[1] + ux * HEAD_HALF_WIDTH],
                    [base[0] + uy * HEAD_HALF_WIDTH, base[1] - ux * HEAD_HALF_WIDTH],
                ]
                    .map((p) => p.join(","))
                    .join(" ");
                const pillWidth = text.length * 17 + 46;

                return (
                    <g key={text}>
                        {/* tmavý podklad, aby bola šípka čitateľná na svetlej aj tmavej časti fotky */}
                        <line x1={label[0]} y1={label[1]} x2={base[0]} y2={base[1]} stroke={INK} strokeOpacity={0.55} strokeWidth={9} strokeLinecap="round" />
                        <polygon points={head} fill={INK} fillOpacity={0.55} stroke={INK} strokeOpacity={0.55} strokeWidth={6} strokeLinejoin="round" />
                        <line x1={label[0]} y1={label[1]} x2={base[0]} y2={base[1]} stroke={CREAM} strokeWidth={3.5} strokeLinecap="round" />
                        <polygon points={head} fill={CREAM} stroke={CREAM} strokeWidth={1.5} strokeLinejoin="round" />

                        {/* bodka na vchode s jemným pulzovaním */}
                        <circle
                            cx={tip[0]}
                            cy={tip[1]}
                            r={9}
                            fill={CREAM}
                            fillOpacity={0.7}
                            className="origin-center animate-ping [animation-duration:2.4s] [transform-box:fill-box] motion-reduce:hidden"
                        />
                        <circle cx={tip[0]} cy={tip[1]} r={7} fill={CREAM} stroke={INK} strokeWidth={2.5} />

                        {/* štítok */}
                        <rect
                            x={label[0] - pillWidth / 2}
                            y={label[1] - PILL_H / 2}
                            width={pillWidth}
                            height={PILL_H}
                            rx={PILL_H / 2}
                            fill={INK}
                            stroke={CREAM}
                            strokeWidth={1.5}
                        />
                        <text
                            x={label[0] + 1.5}
                            y={label[1]}
                            textAnchor="middle"
                            dominantBaseline="central"
                            fill={CREAM}
                            fontSize={22}
                            letterSpacing={3}
                            style={{ fontFamily: "var(--font-marcellus), serif" }}
                        >
                            {text.toUpperCase()}
                        </text>
                    </g>
                );
            })}
        </svg>
    );
}
