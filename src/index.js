// Exact age and minimum-age checks on ISO dates, with explicit 29 February handling.
function parse(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) throw new Error(`expected YYYY-MM-DD, got '${iso}'`);
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (mo < 1 || mo > 12 || d < 1 || d > dim(y, mo)) throw new Error(`not a real date: '${iso}'`);
  return [y, mo, d];
}

const leap = (y) => y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
const dim = (y, m) => (m === 2 ? (leap(y) ? 29 : 28) : [4, 6, 9, 11].includes(m) ? 30 : 31);
const pad = (n, w) => String(n).padStart(w, "0");

function birthday(dob, year, feb29) {
  const [, m, d] = dob;
  if (m === 2 && d === 29 && !leap(year)) return feb29 === "mar1" ? `${pad(year, 4)}-03-01` : `${pad(year, 4)}-02-28`;
  return `${pad(year, 4)}-${pad(m, 2)}-${pad(d, 2)}`;
}

/** Completed years of age on the date `on`. */
export function ageOn(dob, on, feb29 = "mar1") {
  const b = parse(dob);
  const [y] = parse(on);
  return y - b[0] - (on < birthday(b, y, feb29) ? 1 : 0);
}

export function isAtLeast(dob, minAge, on, feb29 = "mar1") {
  const b = parse(dob);
  const age = ageOn(dob, on, feb29);
  const turns = birthday(b, b[0] + minAge, feb29);
  return { meets: on >= turns, age, turns_on: turns };
}
