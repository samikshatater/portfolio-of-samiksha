import { useMemo, useState } from "react";

// A small interactive board: move the knight around.
// It nods to the chess project and shows a bit of JavaScript logic.

const SIZE = 8;
const JUMPS = [
  [1, 2], [2, 1], [2, -1], [1, -2],
  [-1, -2], [-2, -1], [-2, 1], [-1, 2],
];
const FILES = "abcdefgh";
const KNIGHT = "♞︎";

const key = (r, c) => `${r}-${c}`;
const name = (r, c) => `${FILES[c]}${SIZE - r}`;

export default function KnightBoard() {
  const [pos, setPos] = useState([7, 6]); // g1, where a knight starts
  const [visited, setVisited] = useState(() => new Set([key(7, 6)]));

  const targets = useMemo(() => {
    const t = new Set();
    for (const [dr, dc] of JUMPS) {
      const r = pos[0] + dr;
      const c = pos[1] + dc;
      if (r >= 0 && r < SIZE && c >= 0 && c < SIZE) t.add(key(r, c));
    }
    return t;
  }, [pos]);

  const move = (r, c) => {
    if (!targets.has(key(r, c))) return;
    setPos([r, c]);
    setVisited((v) => new Set(v).add(key(r, c)));
  };

  const reset = () => {
    setPos([7, 6]);
    setVisited(new Set([key(7, 6)]));
  };

  return (
    <figure className="kb">
      <div className="kb-board" role="grid" aria-label="Knight board">
        {Array.from({ length: SIZE }, (_, r) =>
          Array.from({ length: SIZE }, (_, c) => {
            const k = key(r, c);
            const here = pos[0] === r && pos[1] === c;
            const isTarget = targets.has(k);
            const cls = [
              "kb-sq",
              (r + c) % 2 ? "dark" : "light",
              visited.has(k) && !here ? "seen" : "",
              isTarget ? "target" : "",
            ].join(" ");
            return (
              <button
                key={k}
                className={cls}
                onClick={() => move(r, c)}
                disabled={!isTarget}
                aria-label={here ? `Knight on ${name(r, c)}` : isTarget ? `Move knight to ${name(r, c)}` : name(r, c)}
              >
                {here && <span className="kb-knight">{KNIGHT}</span>}
              </button>
            );
          })
        )}
      </div>
      <figcaption className="kb-caption">
        <span>
          {visited.size === 1
            ? "Tap a dot to move the knight."
            : `${visited.size} of 64 squares visited.`}
        </span>
        {visited.size > 1 && (
          <button className="kb-reset" onClick={reset}>Start over</button>
        )}
      </figcaption>
    </figure>
  );
}
