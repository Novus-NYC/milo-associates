const drawings: Record<string, string> = {
  Sweet:
    "M31 18C2 9 12 47 31 57C49 51 64 10 31 18ZM20 8L30 16L36 4L37 15L48 8M23 29v2m15-5v2m-8 10v2m12-4v2",
  Savory:
    "M5 26L41 9Q54 13 59 25L58 51L5 49ZM6 26H58M24 37a4 4 0 1 0 .1 0M43 33a6 6 0 1 0 .1 0",
  breakfast:
    "M30 6C65 4 68 54 33 58C-2 58-4 8 30 6ZM16 14V50M31 7V56M46 12V52M12 18H52M6 32H58M11 46H53",
  dessert:
    "M12 22Q5 36 15 48L51 35Q58 24 47 12ZM13 23Q26 27 16 48M42 14Q38 25 51 35M10 28Q1 40 12 42M51 17Q64 22 54 30",
  drinks:
    "M8 24H46Q47 52 28 52Q8 52 8 24ZM46 28Q67 25 48 41H43M6 56H52M19 17Q12 10 20 4M33 16Q27 10 34 4",
  truck:
    "M4 13H39V23H49L59 35V45H4ZM39 23V44M12 46a6 6 0 1 0 .1 0M41 46a6 6 0 1 0 .1 0M10 21H31V34H10Z",
};
export default function Mark({ id }: { id: string }) {
  return (
    <svg className="mark" aria-hidden="true" viewBox="0 0 64 64">
      <path
        d={drawings[id]}
        fill="var(--milk)"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
