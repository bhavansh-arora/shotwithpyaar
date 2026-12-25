# Shot with Pyaar

Preview website by Code Bunny. Plain HTML, CSS and JavaScript, with no framework.

## Add the photos
1. Put the photos in a folder. They are used in filename order: the first is the home page opener. Name a file `p16.jpg` to send it to slot 16 (the portrait on About).
2. `python3 tools/photos.py <folder>` (needs Pillow)
3. `node src/build.mjs`

Set each photo's category (`cat`: Couples, Weddings, Portraits or Families), `alt` text and crop (`pos`) in `assets/photos/photos.json`, then build again. Any slot without a photo keeps its lettered panel.

## Edit
- Pages and copy: `src/build.mjs`, then run it. Don't edit the HTML files in the root.
- WhatsApp number, email and light finder cities: `assets/js/config.js`
- Colours, type and spacing: top of `assets/css/site.css`
- Add `?notes=1` to any address to show the explanation notes. `preview-pack.html` is the pitch page (noindex).

## Content to confirm
Nothing here has been checked against the Instagram profile yet.
- Session types (couples, weddings, portraits, families) are a guess.
- All copy is a draft. The About story and portrait are marked spaces.
- Still to add: city, prices, contact details, client reviews, logo.
- "Book a shoot" opens a message builder that copies the text and opens an Instagram chat with @shotwithpyaar. Check that link on a phone.
