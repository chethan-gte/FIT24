Bootstrap: place bootstrap.min.css in bootstrap/css/ and bootstrap.bundle.min.js in bootstrap/js/.
Download from https://getbootstrap.com/docs/5.3/getting-started/download/
The site uses Bootstrap via CDN by default. For local files, in index.html replace the CDN link/script with:
  <link href="/bootstrap/css/bootstrap.min.css" rel="stylesheet">
  <script src="/bootstrap/js/bootstrap.bundle.min.js"></script>

Project structure:
  /bootstrap  → bootstrap.min.css, bootstrap.bundle.min.js
  /css        → style.css, responsive.css
  /js         → main.js (custom JavaScript)
  /images     → static images (site currently uses /img for compatibility)
  /fonts      → custom font files (optional; Google Fonts used via CDN)
