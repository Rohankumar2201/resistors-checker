# Resistor Colour Code Checker

A browser tool that converts resistor colour bands to a value, and a value back to colour bands. Built with HTML, CSS, JavaScript and SVG.

## Features
- 3, 4, 5 and 6-band resistors
- Resistance, tolerance range and temperature coefficient
- Value to colour code, with the nearest standard value
- Clickable resistor drawing with keyboard control
- Light and dark themes

## Run
Download the repository and open `index.html` in a browser. Nothing to install.

## Test
With Node.js installed:

    node --test resistor.test.js

## Files
| File | Purpose |
|---|---|
| `index.html` | Page layout |
| `style.css` | Styling |
| `app.js` | Interface |
| `resistor-engine.js` | Calculations |
| `resistor.test.js` | Tests |

## Limitations
- Zero-ohm links and a black first band are not supported.
- E192 is not included, so ±0.5% and tighter are compared with E96.

## License
MIT, see [LICENSE](LICENSE).
