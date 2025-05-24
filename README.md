# Age verification calculator with leap-day handling

An age check that gets the day-before-the-birthday and the 29 February cases right, and tells you the day the person turns old enough.

## Why this exists

Age gates are usually written as (today - birthdate) / 365, which is off by a day around every birthday and wrong for leap-day births. Once a date of birth comes off an ID document, the arithmetic should be exact and the 29 February rule should be an explicit choice, not an accident.

## The rules it applies

- Dates are plain ISO strings (YYYY-MM-DD), so no time zone is involved.
- Age is the number of birthdays passed on the given date.
- For people born on 29 February the birthday in a common year is either 28 February or 1 March. You pick with the `feb29` option, and the default is 1 March.
- `is_at_least` also returns the date on which the person reaches the minimum age, which is handy for error messages.

## Usage

Needs Node 18 or newer, no dependencies. From the repository folder:

```bash
cd age-gate-check-js
npm test
```

## Example

```js
import { isAtLeast } from "./src/index.js";

const result = isAtLeast("2008-03-15", 18, "2026-03-14");
console.log(result);
```

Result:

```json
{
  "meets": false,
  "age": 17,
  "turns_on": "2026-03-15"
}
```

Or from the command line:

```bash
node bin/cli.js '2008-03-15' 18 '2026-03-14'
```

## Before you rely on it

- The legal age of majority and the 29 February rule differ by country and by purpose. Check yours.
- A date of birth is only as trustworthy as where it came from. Reading it off a verified document is better than a typed field.

---

## Production use

Where the date of birth comes from matters. FaceOnLive's ID document recognition SDK reads it from the document itself, and its face recognition SDK can tie the document to the person holding it.

[FaceOnLive](https://faceonlive.com) · [GitHub](https://github.com/FaceOnLive)

## Contributing

The shared test cases live in `test/cases.json` and run with plain `node --test`. The same cases are used by the Python, Node and browser versions of this tool, so the three stay in step.

## License

MIT, see [LICENSE](LICENSE).
