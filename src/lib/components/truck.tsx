import { brand, c } from "../content";
function Cone() {
  return (
    <g fill="var(--butter)">
      <path d="M-32 0H32L6 88Q0 97-6 88Z" />
      <path
        d="M-26 14L14 54M-17 42L8 67M-20 0L21 39M1 0L25 24M28 8L-16 52M17 40L-8 66M14 0L-20 34M-6 0L-26 20"
        strokeWidth="1.7"
      />
      <g fill="var(--milk)">
        <path d="M-29 1C-58-2-50-29-30-32C-44-47-26-58-19-59C-28-78 5-77-2-102Q34-86 23-64Q47-51 32-34C56-24 54 0 30 1Z" />
        <path d="M-30-32Q4-28 32-34M-19-59Q7-56 23-64" />
      </g>
      {Array.from({ length: 26 }, (_, i) => (
        <path
          key={i}
          transform={
            "translate(" +
            (((i * 37) % 63) - 31) * (i > 17 ? 0.55 : 1) +
            " " +
            (-7 - i * 2.8) +
            ") rotate(" +
            i * 71 +
            ")"
          }
          d="M-3 0h6"
          stroke={
            ["var(--pink)", "var(--ink)", "var(--butter)", "var(--sky)"][i % 4]
          }
          strokeWidth="5"
        />
      ))}
    </g>
  );
}
export default function Truck({
  view = "home",
}: {
  view?: "home" | "window" | "gone";
}) {
  return (
    <svg
      className={"truck " + view}
      viewBox={
        view === "window"
          ? "150 140 362 206"
          : view === "gone"
            ? "-330 0 760 530"
            : "0 0 760 530"
      }
      aria-hidden={view !== "home"}
      role={view === "home" ? "img" : undefined}
      aria-label={view === "home" ? c.vehicle : undefined}
      stroke="currentColor"
      strokeWidth="4"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="var(--milk)"
    >
      <defs>
        <pattern
          id="tiles"
          width="160"
          height="124"
          patternUnits="userSpaceOnUse"
        >
          {["milk", "pink", "sky", "butter"].map((color, i) => (
            <rect
              key={color}
              x={(i % 2) * 80}
              y={Math.floor(i / 2) * 62}
              width="80"
              height="62"
              fill={"var(--" + color + ")"}
              stroke="none"
            />
          ))}
        </pattern>
      </defs>
      <g stroke="none">
        <path d="M50 102q2-23 27-22c1-50 76-58 86-9q36-8 43 31M563 198q3-37 40-30c10-47 70-37 73 1q42-6 46 29" />
        <ellipse cx="381" cy="476" rx="368" ry="13" fill="currentColor" />
      </g>
      <path
        d="M219 76Q338-6 457 74T639 82"
        strokeDasharray="6 10"
        strokeWidth="2.5"
        fill="none"
      />
      <path
        className="plane"
        transform="translate(634 88) rotate(-24)"
        d="M0 0l-17-20h12l19 13h25L18-42h14L68-7q32 0 32 7T68 7L32 42H18L39 7H14L-5 20h-12Z"
        fill="var(--butter)"
      />
      <g className="van">
        <path
          fill="url(#tiles)"
          d="M45 426V160Q45 126 79 126H498Q526 126 529 155L537 219H584Q605 219 615 239L654 310L711 325Q728 330 728 352V426Z"
        />
        <path
          fill="var(--sky)"
          d="M529 219V426H648V311L606 240Q600 227 586 227H530"
        />
        <path fill="currentColor" d="M547 245H590L623 306H547Z" />
        <path
          d="M564 291L580 265M574 293L585 275"
          stroke="var(--milk)"
          strokeWidth="3"
        />
        <path d="M545 325h20M659 349h32m-32 10h32m-32 10h32" />
        <rect
          x="706"
          y="337"
          width="22"
          height="29"
          rx="7"
          fill="var(--butter)"
        />
        <rect x="32" y="406" width="705" height="24" rx="9" />
        {[162, 594].map((x) => (
          <g key={x} className="wheel">
            <circle cx={x} cy="423" r="66" fill="var(--butter)" />
            <circle cx={x} cy="423" r="54" fill="currentColor" />
            <circle cx={x} cy="423" r="32" />
            <circle cx={x} cy="423" r="15" fill="var(--pink)" />
            <circle cx={x} cy="399" r="3" fill="currentColor" />
          </g>
        ))}
        <rect
          x="185"
          y="165"
          width="298"
          height="159"
          rx="8"
          fill="currentColor"
        />
        <path d="M197 311V193H470V311Z" fill="var(--sky)" />
        {[231, 299, 367, 435].map((x, i) => (
          <g
            key={x}
            transform={"translate(" + x + " 267) scale(.43)"}
            strokeWidth="6"
          >
            {i % 2 === 0 ? (
              <Cone />
            ) : (
              <path
                fill="var(--butter)"
                d="M0 91L-68-54Q-22-122 68-54Z M0 91L37-72L-68-54M0 91L-34-79L68-54"
              />
            )}
          </g>
        ))}
        <rect x="170" y="310" width="324" height="16" rx="6" />
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            transform={"translate(" + (163 + i * 42) + " 157)"}
            fill={i % 2 ? "var(--milk)" : "var(--pink)"}
            d={"M0 42l" + (20 - i * 5) + " -42h37L42 42v12a21 20 0 0 1-42 0Z"}
          />
        ))}
        <g
          transform="translate(111 262) rotate(-12) scale(1.26)"
          strokeWidth="3"
        >
          <Cone />
        </g>
        <g fill="currentColor" stroke="none" textAnchor="middle">
          <text
            x="355"
            y="382"
            fontSize="34"
            fontFamily="var(--display)"
            fontWeight="800"
          >
            {brand}
          </text>
          <text x="588" y="352" fontWeight="900" fontSize="14">
            {c.cream}
          </text>
        </g>
      </g>
    </svg>
  );
}
