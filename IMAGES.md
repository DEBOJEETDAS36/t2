# Adding your images

Drop files into `public/images/` using the names below. No code changes needed — each spot shows your image automatically
and falls back to the current placeholder when a file is missing. Any of png, jpg, jpeg, webp, avif, svg or gif works.
Rebuild (or restart `npm run dev`) after adding files.

| What | File name | Tip |
|---|---|---|
| Logo (navbar + footer) | `logo.png` / `logo.svg` | Transparent background (square or wide). Displayed large in the navbar (118px tall, 94px on scroll) and footer (158px tall). |
| Logo for light theme (optional) | `logo-light.png` | Use if your logo is white/light — `logo.*` is used on the dark theme, this one on the light theme. |
| Home banner slider (4–5 images) | `banner/banner-1.jpg`, `banner-2.jpg` … | Landscape, about 1920 × 1080, under ~300 KB each. Every image in this folder becomes a slide, in file-name order; the number sets the order and any text after it becomes the caption (`banner-1-bali.jpg` → “Bali”, `banner-2.jpg` → no caption). With no images, gradient slides are shown. |
| Gallery photos | `gallery/<any-name>.jpg` | Every image in this folder appears on `/gallery`, in file-name order. The file name becomes the caption (`Kerala Backwaters.jpg` → “Kerala Backwaters”). Put a photo in a sub-folder to add a filter chip: `gallery/domestic/kerala.jpg` appears under “Domestic”. Square photos work best; any size is fine. |
| Partner logos | `partners/<any-name>.png` | Every file in this folder appears in the scrolling strip. Use transparent PNG/SVG; they show as white (dark theme) / grey (light theme) and turn colour on hover. Name a file `something-color.png` to always show its original colours. |
| Package cards (home) | `tours/<tour-slug>.jpg` | About 800 × 500. Slugs for the home page: bali-nusa-penida, dubai-abu-dhabi, blissful-japan, vietnam-unfolded, jewel-of-the-nile, scenic-new-zealand |
| Destination tiles | `destinations/southeast-asia.jpg`, `dubai.jpg`, `italy.jpg`, `kerala.jpg`, `south-africa.jpg` | The big first tile is southeast-asia (about 900 × 700). |
| Blog cards | `blogs/bali-beyond-the-beaches.jpg`, `japan-in-autumn.jpg`, `planning-an-egypt-cruise.jpg` | About 800 × 500. |
| More page — flights section | `flights/flight-hero.jpg` (any file named `flight.*` also works) | Landscape, about 1000 × 700. Shown behind the boarding-pass card. |
| More page — travel insurance section | `insurance/insurance-hero.jpg` (any file named `insurance.*` also works) | Landscape, about 1000 × 700. Shown behind the coverage summary card. |
| Cruise page — hero | `cruise/Banner.jpeg` | Landscape, about 2400 × 1000. Shown behind the hero headline. |
| About page — hero | `about/Banner.png` | Landscape, about 2400 × 1000. Shown behind the “Your brand, our passion.” headline. |
| Leisure page — hero | `leisure/Banner.png` | Landscape, about 2400 × 1000. Shown behind the “Holidays designed around you.” headline. |
| MICE page — hero | `mice/Banner.jpeg` | Landscape, about 2400 × 1000. Shown behind the “Events that move people, and businesses.” headline. |
| Blogs page — hero | `blogs/Banner.png` | Landscape, about 2400 × 1000. Shown behind the “Stories & inspiration for the curious traveller.” headline. |
| Gallery page — hero | `gallery/hero.jpg` | Landscape, about 2400 × 1000. Shown behind the “Moments from the road.” headline. |
| Contact page — hero | `contact/hero.jpg` | Landscape, about 2400 × 1000. Shown behind the “Let’s plan your escape.” headline. |
| More page — hero | `more/hero.jpg` | Landscape, about 2400 × 1000. Shown behind the “Everything else, handled.” headline. |
| More page — visa section | `visa/hero.jpg` (or any file named `visa.*` / `visa-hero.*`) | Landscape, about 1600 × 600. Shown above the visa details. |
| More page — passport section | `passport/hero.jpg` (or any file named `passport.*` / `passport-hero.*`) | Landscape, about 1600 × 600. Shown above the passport details. |
| Cruise page — cruise lines | `cruise/cordelia-cruise.jpg`, `royal-caribbean.jpg`, `singapore-dream-cruise.jpg`, `disney-cruise.jpg`, `norwegian-cruise-line.jpg`, `costa-cruise.jpg` | About 800 × 500. Optional line logos: `cruise/logo-<line-slug>.png` (for example `cruise/logo-royal-caribbean.png`). |
| Cruise page — destinations | `cruise/dest-singapore.jpg`, `dest-dubai.jpg`, `dest-mediterranean.jpg`, `dest-europe.jpg`, `dest-alaska.jpg`, `dest-caribbean.jpg`, `dest-river-cruises.jpg`, `dest-coastal-cruises.jpg` | About 800 × 600. |
| Testimonial photos | `testimonials/ananya-sen.jpg`, `rohan-mehta.jpg`, `priya-das.jpg` | Square, about 200 × 200. |

All tour slugs (for future use): kerala-backwaters-hills, royal-rajasthan, magical-ladakh, amazing-arunachal, goa-beach-escape, andaman-island-hopping, darjeeling-sikkim, kashmir-paradise, himachal-highlands, corbett-ranthambore-safari, bali-nusa-penida, dubai-abu-dhabi, thailand-island-trails, maldives-overwater-bliss, blissful-japan, vietnam-unfolded, swiss-alps-paris, jewel-of-the-nile, scenic-new-zealand, kenya-safari

For a favicon, add `app/icon.png` (any square PNG).
