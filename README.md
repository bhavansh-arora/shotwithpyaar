# Shot with Pyaar

A working preview website for [@shotwithpyaar](https://www.instagram.com/shotwithpyaar/): photography and content creation for weddings, events and brands in Chicago and Texas.

Live preview: https://shotwithpyaar.codebunny.net

## The idea

“Color & light are everything. They do more than make a photo look good, they tell you how to feel.” That is @shotwithpyaar’s own caption, and the site is built on it. The pages are one dark room, and whichever photo is in front lights it. Swipe through the photos on the home page and the whole screen takes on their colors. Every section has its own light, and moving between pages changes the lights.

Each photo’s two light colors are set next to it in `src/content.mjs` (`g`), picked from the photo itself.

## Pages

| Page | What it is for |
| --- | --- |
| `index.html` | Home, the front door: a turning fan of photos, seven doors into the site, the introduction post, the seven functions, two rows of sliding photos, the photo and content slider, client messages, how it works and four questions |
| `work.html` | Every photo, filtered by event and by photography or iPhone content. `work.html#photo` and `work.html#content` open with only those, handy as links in a story or a DM |
| `weddings.html` | Baat pakki to walima, one card each, plus the planner |
| `parties.html` | Showers, birthdays, graduations and portraits |
| `brands.html` | Restaurants, shops and launches, plus the brief builder |
| `photo-or-content.html` | The pinned post as a page, with a slider and a quiz |
| `notes.html` | Pyaar notes: client messages, word for word |
| `about.html` | What pyaar means, the "Back to Business" letter, the gear |
| `inquire.html` | The message writer |
| `preview-pack.html` | What was found, what was built, a picture of each of the nine pages, what happens next. Hidden from search and from the menu |

### Getting around

- **Laptops (940 px and up):** every page name is in the header, on one line. The page you are on is in its own color with a fine line under it.
- **Phones and tablets:** one slim line with the logo, Inquire and Menu. The Menu button opens the full list with pictures.
- **While scrolling:** the header stays on screen. Only very low windows, like a phone on its side, hide it on the way down.

Home has photo doors to seven pages, and its “Write your DM” button opens the eighth, Inquire. Work, Weddings, Parties, Brands, Photo or content?, Pyaar notes and About each end with a link to the next page, in the order of the menu. Every page has one picture that stands for it on Home, in the menu and in those links (`PIC` in `src/layout.mjs`).

The names and their order come from `nav` in `src/site.json`. A third item there is a shorter name for narrow screens.

On the Work page a small camera or phone sign on each picture says whether it is photography or iPhone content. With a mouse, the word appears when you point at it.

The nine page pictures on the pitch page are phone-size screenshots, `assets/img/page-*.webp`. Take them again when the top of a page changes.

Add `?notes=1` to any address for a guided tour: twelve short notes on eight pages with one running count, and buttons to go on or back. The order and the count come from `tour` in `src/content.mjs`.

## Where messages go

Nothing is collected or sent by this site. The planner, quiz, brief and message writer share one saved plan in the visitor's own browser. From there:

- **Copy and open Instagram** copies the message and opens the DMs of @shotwithpyaar.
- **Use the inquiry form** opens the existing Jotform with the answers filled in. Names, emails and phone numbers are never put in the link.

Both addresses live in `src/site.json`.

## Editing

Needs Node 20 or newer. No packages to install.

```
node build.mjs
```

- `src/content.mjs`: photos, light colors, captions, credits, crops, functions, client messages, FAQs
- `src/pages/`: one file per page
- `src/parts.mjs`: the interactive tools
- `src/layout.mjs`: header, footer and shared pieces
- `src/brand.mjs`: the logo, lettering and the Urdu word, traced from the profile
- `assets/css/main.css`: colors, spacing and type are set at the top
- `assets/js/`: `core.js` (the light, page changes, menu), `motion.js` (photo fan, reveals, stacked cards), `tools.js` (planner, quiz, brief, gallery)
- `src/og/make.mjs`: favicon and share image

Fonts are Inter Tight for text and Fraunces for headings, both open source and served from `assets/fonts/`. The Fraunces files hold one light cut with Latin letters only, which keeps them near 20 KB each.

The opening (a heart, the name, two shutter curtains) plays once per visit, for one to 2.4 seconds, and a tap skips it. It is in `core.js` (`App.opened`) and `main.css` (`.intro`). Links to a section and visitors with motion turned off never see it. With a mouse, the wheel glides through [Lenis](https://github.com/darkroomengineering/lenis) (MIT, `assets/vendor/`). Phones keep their own scrolling.

To keep scrolling smooth, avoid `backdrop-filter`, animated `filter: blur()` and scaling large cards while the page scrolls.

The built pages sit in the main folder because GitHub Pages serves them from there.

### Adding real clips

The phones on the site play the client's own reel frames, one after another. To play real footage instead, put a short, silent `.mp4` in `assets/film/` (five to ten seconds, upright, under 2 MB) and add `clip: 'name.mp4'` to that photo in `src/content.mjs`. The frame stays as the still picture while the clip loads and for anyone who has motion turned off.

### Showing up on Google

The preview is hidden from search. When it is approved, set `"indexable": true` in `src/site.json` and build again.

## Content for the client to confirm

Everything comes from the public profile, story highlights and inquiry form of @shotwithpyaar. These points need a yes, a correction or a file:

1. **Lines written for this site.** The page headlines, the short intros, the FAQ answers (for example, that a message does not book the date yet, and that the form works without an account), the four steps under “How it works” on Home, the reasons under the four booking details on the Inquire page, and the texts the planner, quiz and brief write. The three sentences on Home's large doors come from the pinned posts, rewritten to say “I”.
2. **What each wedding function means.** One line each on the home page and two or three sentences each on the Weddings page, all written for this site. Please read these closely, for example manjay also being called haldi or mayoun, the Qur’an held over the bride at the rukhsati, and a shalima being a shaadi and walima in one.
3. **Function order.** Baat pakki, dholki, manjay, mehndi, nikkah, rukhsati, walima. Families vary.
4. **"iPhone content" and "Photography" labels.** Every frame from a reel is labeled iPhone content and every photo from a post is labeled Photography. Some may have been taken on the G7X.
5. **Ifrah & Amaan's nikkah.** The caption credits @shotwithpyaar for content and @baqarzaidiphotography for photo and video, and the Nikkah card and the photo viewer both say so. Is a frame from the reel fine to show?
6. **Client messages.** Copied word for word from the "pyaar notes" highlight. The labels above and below them were written for this site. The Ink & Ember thank you is the start of a longer post and ends in dots. Please check everyone is happy to be quoted.
7. **Businesses and events on the Brands page.** Which were paid work and which were features? Gathers Tea Bar is shown as a personal favorite, and Seoul Aesthetics & Wellness with the caption from its reel. The Ink & Ember launch and Seoul pictures are single frames from those reels, so a yes from both businesses would be good.
8. **People in the photos.** A yes from the couples, families and guests shown.
9. **Next day delivery** for content, as stated in the pinned post. The Brands page gives that promise its own section ("Launch today. Reels tomorrow."). The usual timeline for edited photos is still open.
10. **Cities.** Chicago and Texas. Should Dallas or others be named?
11. **The gear.** iPhone 16 Pro Max and G7X come from the posts. Which professional camera?
12. **Not on the site yet:** the owner's name, a portrait, prices or packages.
13. **Two or three short silent clips** for the moving phones (see "Adding real clips").
14. **Original photos.** The pictures here are Instagram size (up to 819 x 1456 for reels, 1076 x 1076 for photos). Full size files will look sharper on large screens. The graduation photo was posted cropped just above the smile, so a version with the whole face would help.
