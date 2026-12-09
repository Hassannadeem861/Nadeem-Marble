# Nadeem Marbles: SEO overview

Everything currently done for search engines on the Nadeem Marbles website, in one place.

- Website: https://nadeem-marble.vercel.app (English `/en`, Urdu `/ur`)
- Last checked: 9 December 2026 (counts from the production build)

## At a glance

| Area | What is in place |
|---|---|
| Target market | Karachi first, then the rest of Pakistan |
| Languages | English and Urdu (right-to-left), each page in both |
| Indexed pages | 152 URLs in the sitemap (76 pages × 2 languages) |
| Service pages | 15 |
| Area pages | 14 Karachi areas, plus a directory of 124 areas |
| Blog guides | 30 |
| Free tools | 3D floor preview, room visualizer, tile quantity calculator |
| Structured data | Business, website, breadcrumbs, articles, services |
| Local presence | Google Business Profile and Facebook page, both linked |
| Search Console | Site verified (verification tag in the site code); sitemap available at `/sitemap.xml` |

## 1. Keyword strategy

- **Karachi first:** pages and guides answer what people in Karachi search for, such as tiles, marble, fixing, polishing, bathrooms and kitchens.
- **Evidence-based:** topics were chosen from Google autocomplete suggestions for Pakistan, which show what people actually type. No search volumes are claimed, because no reliable volume data was available.
- **One topic per page:** each keyword group has one page, so pages do not compete with each other. When a topic was already covered, the existing page was improved instead of creating a new one.
- **Searches people use:** "marble flooring cost in Karachi", "porch tiles design in Pakistan", "best marble for stairs in Pakistan", "ceramic vs porcelain tiles", "bedroom tiles design in Pakistan", "tiles grouting epoxy", "hollow tiles", "anti slip tiles".

## 2. Pages built for search

### Service pages (15)

Tile installation · Marble installation · 2D/3D surface modelling · Surface design · Pattern and layout planning · Bathroom tile and marble installation · Kitchen tile and marble installation · Marble flooring · Wall cladding and feature walls · Marble polishing and restoration · Staircases and custom marble work · Tile and marble supply · Brick masonry (chonai), including boundary walls · Wall and ceiling plastering · House construction and finishing.

Services the business has not confirmed are not shown to search engines (`noindex`) and stay out of the sitemap.

### Area pages (14)

Shah Faisal Town, Gulshan-e-Iqbal, Gulistan-e-Johar, Defence (DHA), Clifton, North Nazimabad, PECHS, Bahadurabad, Federal B Area, Nazimabad, Saddar Town, Malir, Korangi and Bahria Town.

- **Unique text:** each area page has its own local content (landmarks and nearby areas), so the pages are not copies of each other.
- **Service Areas page:** lists all 124 areas the business supplied, with search and a letter filter.
- **No invented coverage:** areas are only added when the business confirms it works there.

### Blog guides (30)

| Topic group | Guides |
|---|---|
| Cost and planning | Marble flooring cost in Karachi · How to calculate tiles and marble quantity · Floor tile sizes · Tile layout patterns · Commercial marble and tile flooring |
| Choosing materials | Types of marble in Pakistan · How to choose marble for your home · Marble vs porcelain tiles · Ceramic vs porcelain tiles · Marble vs granite kitchen countertops · Tiles for kitchens and bathrooms · Bedroom and lounge floor tiles · Anti-slip tiles · Porch, terrace and roof tiles · Best marble for stairs in Pakistan |
| Construction and finishing | House construction sequence in Karachi · Wall plastering guide · Brickwork and plaster cost in Karachi (cost factors, no rates) · Plaster ratio and thickness · Cracks in plaster (walls and ceilings) |
| Design | Marble floor design ideas · Boundary wall design ideas · Front elevation tiles and stone |
| Fixing and care | How marble and tiles should be fixed · Hollow tiles: causes and repair · Tile grouting · Marble stains, cracks and yellowing · How to maintain marble flooring |
| Using our tools | How to use the 3D floor preview · How to use the room visualizer |

Every guide has:
- an English and an Urdu version, written naturally for each language
- 3 frequently asked questions
- tables or lists where they help
- links to related guides and services
- a contact or WhatsApp call to action

No guide includes invented prices, guarantees or claims.

### Free tools (help people stay and come back)

- **3D floor preview** on the home page: choose the room, stone, tile size, pattern, finish, grout and lighting, and see an estimate of how many tiles are needed.
- **Room visualizer** (`/room-visualizer`): try tiles on a sample washroom or your own room photo, wall by wall.
- **Tile quantity calculator** inside the quantity guide.

## 3. On-page SEO

- **Titles:** every page has its own title, with "| Nadeem Marbles" added after it.
- **Descriptions:** every page has its own meta description of 160 characters or less.
- **Headings:** one main heading (H1) per page, with clear sub-headings under it.
- **Breadcrumbs:** shown on inner pages and also sent to Google as structured data.
- **Internal links:**
  - services link to related guides and design ideas
  - guides link to services, other guides and the tools
  - area pages link to services and the contact page
  - no page is left without links pointing to it
- **FAQs:** visible on key pages to answer common customer questions.
- **Image alt text:** every image has a description in English and Urdu.
- **Calls to action:** call, WhatsApp and quote buttons on every page.

## 4. Technical SEO

- **Canonical URLs:** each page tells Google its one official address.
- **Language tags (hreflang):** every page links its English and Urdu versions, with English as the default.
- **Sitemap:** `/sitemap.xml` is generated automatically. New services, guides and area pages are added to it as soon as they are created.
- **Robots:** `/robots.txt` allows all crawling and points to the sitemap.
- **Old address redirect:** the old address `haroon-marble.vercel.app` permanently redirects (308) to the same page on `nadeem-marble.vercel.app`, so only one address is indexed.
- **Language redirect:** visiting `/` or a page without `/en` or `/ur` sends the visitor to their saved language, or English.
- **Pages kept out of search:** unconfirmed services and the image credits page are set to `noindex`, but their links can still be followed.
- **Custom 404 pages:** branded, in both languages.
- **Static pages:** every page is built in advance as static HTML, which loads fast and is easy for Google to read.

## 5. Structured data (schema)

| Schema | Where | What it tells Google |
|---|---|---|
| HomeAndConstructionBusiness | Every page | Business name, address in Shah Faisal Colony, phone, email, opening hours (24/7), map location, Google Maps link, service area (Karachi, Pakistan), linked profiles |
| WebSite | Every page | Site name and language |
| BreadcrumbList | Inner pages | Where the page sits in the site |
| Article | Blog guides | Headline, date, image, author organisation |
| Service | Service pages | Service name, description and provider |

Linked profiles (`sameAs`): Google Business Profile and the Facebook page.

Some things are deliberately **not** added, because they would be untrue or against Google's rules:
- **Ratings and reviews:** the business has no published reviews yet.
- **Prices:** no confirmed prices are published.
- **FAQ schema:** FAQs are shown on the page, but not marked up as FAQ schema.

## 6. Local SEO

- **Google Business Profile:** linked from the site (maps link, contact page and schema), and the map on the contact page points to the same pin.
- **Same details everywhere:** the business name, address, phone, WhatsApp and email are identical on the website, in the schema, and on Facebook.
  - Name: Nadeem Marbles
  - Address: Reta Plot, Shah Faisal Colony, Sector 23, Karachi 75230
  - Phone: 0315 1283438 · WhatsApp: 0316 4593747 · Email: marblesnadeem@gmail.com
- **Facebook page:** linked in the footer and in the schema.
- **Karachi context:** local words are used naturally across pages, such as Karachi areas, heat, monsoon and dust.
- **Trust signals:**
  - 20+ years of experience
  - the founder's name and photo on the About page
  - a "Meet the Developer" section
  - legal pages (privacy policy and terms)

## 7. Urdu (bilingual) SEO

- **Full Urdu version:** every page has a real Urdu version at `/ur`, written in natural Urdu rather than word-for-word translation.
- **Right-to-left layout:** Urdu pages use a right-to-left layout and a Nastaliq font.
- **Language codes:** Open Graph uses `en_PK` and `ur_PK` for link previews in each language.

## 8. Images and speed

- **Image formats:** images are served as WebP or AVIF in sizes that fit the screen.
- **Optimised stock photos:** stock photos are resized to about 1600 px. Their credits are listed on the image credits page.
- **Heavy tools load late:** the 3D and room visualizer code only loads when it is needed.
- **Fonts:** fonts are served from the site itself.
- **Progress bar:** a light bar shows while pages change.

## 9. Social sharing

Every page has an Open Graph and Twitter card, with a title, description and image, so links look good on WhatsApp, Facebook and X.

## 10. Content rules followed

- No invented facts, prices, reviews, project counts, guarantees or "best in Karachi" claims.
- Helpful answers first, with no keyword stuffing.
- Karachi first, and natural Urdu.

## 11. How SEO is checked

- **Google Search Console:** the site is verified. A local script (`seo-tools/`) pulls search queries and page data into a report.
- **Checks after every content change:**
  - production build
  - an audit of every page for title and description length, one H1, duplicates and inbound links
  - a crawl of every sitemap URL for errors and broken links
- **Last full check (2 November 2026):** 130 URLs, 0 page errors, 0 broken links, 0 duplicate titles or descriptions. On 9 December 2026 the build produced 144 sitemap URLs; the full page crawl was not repeated.

## 12. Next steps (not done yet)

1. **Google reviews:** ask every satisfied customer for a review. This is the biggest gap for Maps and local results. Once real reviews exist, they can be shown on the site.
2. **Real project photos:** add photos of finished work in Karachi to the design ideas and area pages.
3. **More areas:** KDA Scheme 1, Old Clifton, Malir Cantonment and Askari 1 to 5 are now confirmed and listed in the area directory (no own pages). Add others only after the business confirms them.
4. **Custom domain:** moving to a custom domain (for example `nadeemmarbles.com`) would look more trustworthy. The redirect and canonical setup is ready for it.
5. **Links from other sites:** listings on Pakistani business directories, and mentions from suppliers, architects and interior designers.
6. **Search Console data:** review it every month and update the pages that get impressions but few clicks.
7. **More profiles:** Instagram is now linked. Add TikTok and YouTube to the site and the schema once they exist.
