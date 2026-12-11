// Self-hosted web fonts, served from our own origin instead of Google Fonts so
// the first paint doesn't wait on two extra connections. Only the Thai and
// Latin subsets the site uses, without hinting and with only the Latin characters
// the site uses (scripts/subset-fonts.mjs makes them from @fontsource/kanit and
// @fontsource/roboto-condensed); a face is downloaded only once text needs it.
// Kanit 300–800 (800: page titles on /hall-of-fame and /results only) and 300 italic;
// Roboto Condensed 500–800 and 600 italic.
import './fonts.css'
