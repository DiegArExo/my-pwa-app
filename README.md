# Dune Deck: host it and install it on your phone

## 1. Host it (free, about 2 minutes)
Pick one:
- Netlify Drop (easiest): go to app.netlify.com/drop and drag this whole folder onto the page. You get a link like https://something.netlify.app
- GitHub Pages: upload the folder contents to a repository, then Settings > Pages > deploy from the main branch.
- Cloudflare Pages: Workers & Pages > Create > Pages > Upload assets.
The site must be on https (all of these are). Opening index.html from a file will not install.

## 2. Put it on your phone
- Android (Chrome): open your link. Tap the "Install app" button in the menu bar, or Chrome menu > Install app.
- iPhone (Safari only): open your link, tap Share, then "Add to Home Screen".
It then opens full screen with its own icon, and works offline.

## 3. When you change the site
Re-upload the files, and in sw.js change 'dune-deck-v1' to 'dune-deck-v2' so phones pick up the update.

## Optional: a real APK / store listing
Go to pwabuilder.com, enter your link, and download the Android (APK/AAB) or iOS package.
