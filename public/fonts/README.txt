Self-hosted variable fonts go here.

Add these two files (exact names matter — they're referenced in
src/styles/global.css):

  fraunces-variable.woff2
  hanken-grotesk-variable.woff2

Where to get them:

  Fraunces        https://fonts.google.com/specimen/Fraunces
  Hanken Grotesk  https://fonts.google.com/specimen/Hanken+Grotesk

Easiest path: use https://gwfh.mranftl.com/fonts (google-webfonts-helper),
download the variable woff2 for each, and rename to match the names above.

Until you add them, the site falls back to system serif/sans automatically,
so it still builds and runs.
