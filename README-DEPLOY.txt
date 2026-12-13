DREAM BYTE GAMES PORTAL - DEPLOY STEPS (all free)

1. Upload this whole folder's CONTENTS to a new GitHub repo (e.g. dreambyte-portal).
2. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git > pick the repo.
   Build command: (leave empty)   Output directory: /
3. After deploy you get https://NAME.pages.dev
4. Replace the placeholder address everywhere:
   find:    https://YOUR-SITE.pages.dev
   replace: https://NAME.pages.dev
   (files: all .html, sitemap.xml, robots.txt)
5. Google Search Console > add the site > submit /sitemap.xml
6. To add the next game: copy games/tower-blox as games/NEW-GAME, edit the page text,
   add a card on index.html and games.html, add its URL to sitemap.xml.
