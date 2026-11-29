# RastinTJ

A one-page portfolio for RastinTJ, a freelance short-form editor in Fredericton, New Brunswick. The page is a single `index.html` file plus an `assets` folder. It is meant to win Upwork proposals: every hire button goes to an Upwork profile. There is no contact form, no email address, and no “book a call.”

There is no build step and no account to pay for. Tailwind, GSAP, Lucide, and the fonts load from public CDNs when the page is open.

## Preview locally

From this folder:

```bash
python3 -m http.server 47321
```

Open [http://127.0.0.1:47321](http://127.0.0.1:47321).

Opening `index.html` directly in a browser also works for reading the page. Use the local server when you want the “Copy link” button to behave the way it will on GitHub Pages.

## Edit the config

Almost everything you will change often is the `const SITE = { ... }` object near the bottom of `index.html`. Search for `const SITE`.

| What | Where |
| --- | --- |
| Upwork profile | `SITE.upworkUrl` (every button uses this; keep the placeholder until the real profile URL is pasted) |
| Intro spots | `SITE.spotsLeft` (a number; the page prints “Spots left: N of 5”) |
| Reply time | `SITE.replyTime` (leave `""`; the page prints “I reply within X” only when this is set) |
| Photo | `SITE.photoUrl` (leave `""`; an avatar renders only when this is a path or URL) |
| Testimonial | `SITE.testimonial` (`{ quote, name, link }`; the block renders only when `quote` is set) |
| Before / after stills | `SITE.compare.before` and `SITE.compare.after` |
| Portfolio | `SITE.portfolio` |

The live headline is “Your first edited short video, from $10.” Only “$10” is the lime accent. Intro prices for the first 5 clients are written in the HTML: Test Cut $10, Short Edit $30, Caption Pack $40 for 5 videos.

Do not add testimonials, star counts, client names, logos, or view counts until they are real and you have permission to show them. The page leaves that section out on purpose.

### Upwork links

Replace the placeholder:

```js
upworkUrl: "https://www.upwork.com/freelancers/~YOUR_REAL_ID",
```

Every “Start a $10 Test Cut on Upwork” button and the small Upwork link in the header use `SITE.upworkUrl`.

### Intro spots, reply time, photo, testimonial

```js
spotsLeft: 5,
replyTime: "",
photoUrl: "",
testimonial: { quote: "", name: "", link: "" },
```

`spotsLeft` is how many of the first 5 intro spots are still open. Set `replyTime` to a short phrase such as `"a few hours"` only when you want “I reply within a few hours” on the page. Set `photoUrl` to an image path when you have a photo. Fill `testimonial` only with a real quote you have permission to show; leave `quote` empty and the page shows nothing there. Do not invent a review, a star rating, or a discount in exchange for a review.

### Showreel

Upload the reel to YouTube or Vimeo as **unlisted**, then paste the id:

```js
showreel: { provider: "youtube", id: "xxxxxxxxxxx" }
```

An id is the 11 characters after `v=` in a YouTube link. A full YouTube or Vimeo URL also works. Until an id is in place, Play showreel opens a slate that says the reel is not uploaded yet.

### Portfolio videos

Each card is one object in `SITE.portfolio`. Copy one and edit it.

```js
{
  title: "Hook in the first second",
  category: "shorts",          // youtube | shorts | ads | podcasts | captions
  aspect: "9:16",              // or "16:9"
  provider: "youtube",         // youtube | vimeo | file
  videoId: "xxxxxxxxxxx",      // unlisted id, or a full YouTube/Vimeo URL
  src: "",                     // only for provider "file", e.g. "assets/cut.mp4"
  poster: "",                  // optional still, e.g. "assets/poster.jpg"
  look: "night",               // interview | desk | wall | night | amber | highkey | podcast
  tone: "dark",                // "dark" = white type, "light" = black type
  caption: "Open on the line.",
  captionFa: "",               // optional second line, or ""
  faLead: false,               // true puts the second line above the first
  summary: "Problem sentence. Solution sentence.",
  sample: true                 // set false only when the label should come off
}
```

Leave `sample: true` on spec work. The card keeps the “Sample project” label. Set `sample: false` only when you are showing a real piece you have the right to show.

`look` and `tone` are the built-in stand-in picture. When you have a real poster, set `poster` and the stand-in is replaced. `tone: "light"` is the black-caption version (bright wall). `tone: "dark"` is white type.

A local file instead of YouTube:

```js
provider: "file",
videoId: "",
src: "assets/reel.mp4",
poster: "assets/reel.jpg"
```

### Before / after

The slider starts on the built-in sample frames:

- `assets/raw.svg`
- `assets/final.svg`

Replace those two files (keep the names), or point the config at stills you export from a real cut:

```js
compare: {
  before: "assets/my-raw.jpg",
  after: "assets/my-final.jpg",
  sample: false
}
```

Set `sample: false` when the frames are a real pair, so the “Sample” tag comes off the slider.

### Photo

Put a photo in `assets/` and set `SITE.photoUrl`:

```js
photoUrl: "assets/portrait.jpg"
```

Leave it as `""` until you have one. The page will not invent a face.

### Turnaround

`SITE.turnaround` is the short phrase `"24–48h for captions"`. It is inserted into the process step and the first FAQ answer. Change the phrase if your real window changes, and keep it short. The trust pill is separate, in `SITE.trust`, because it has to stay one line.

## Category links for Upwork proposals

On the work section, each tab has a link icon, and the row under the tabs has **Copy link to this category**. Paste that into a proposal. The link uses whatever domain the site is actually on.

If the site is a user site (`yourname.github.io`), the links look like this:

```text
https://rastintj.github.io/?category=youtube#work
https://rastintj.github.io/?category=shorts#work
https://rastintj.github.io/?category=ads#work
https://rastintj.github.io/?category=podcasts#work
https://rastintj.github.io/?category=captions#work
```

| Tab | Use it when the job is |
| --- | --- |
| `?category=youtube` | YouTube and talking-head |
| `?category=shorts` | Reels, TikTok, Shorts, 9:16 |
| `?category=ads` | Ads and commercials |
| `?category=podcasts` | Podcasts and explainers |
| `?category=captions` | Caption jobs |

`?filter=shorts` (and the same words for the other tabs) opens the same tab. Extra aliases that also work: `reels`, `tiktok`, `talking-head`, `commercial`, `explainer`.

If the repo is a project site rather than `username.github.io`, the path includes the repo name:

```text
https://rastintj.github.io/REPO_NAME/?category=shorts#work
```

The copy button builds this for you. You do not have to hand-edit the domain into the portfolio.

## Proposal opener

Paste this into an Upwork proposal. Swap `shorts` in the link for the category that matches the job: `youtube`, `ads`, `podcasts`, or `captions`.

```text
Hi [Name], [one specific detail from their post] is what I edit every day, and here are my closest samples: https://rastintj.github.io/?category=shorts — I can send a first cut by [date], and I'd suggest starting with one video as a fixed-price milestone so you can judge the work before a bigger batch.
```

## Deploy free on GitHub Pages

1. Create a free GitHub account if you do not have one.
2. Create a new **public** repository.
   - For a site at `https://your-username.github.io/`, name the repository exactly `your-username.github.io`.
   - Any other repository name also works. The site will be at `https://your-username.github.io/repository-name/`.
3. Upload the contents of this folder to the repository root: `index.html`, `assets/`, `README.md`, and `.nojekyll`. Do not put them inside an extra folder, and do not add a build command.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
6. Set the branch to `main` and the folder to **`/ (root)`**. Save.
7. Wait a minute and refresh. GitHub shows the live URL at the top of the Pages settings.
8. The canonical URL and `SITE.siteUrl` are already `https://rastintj.github.io`. Change both together if the site ever moves.
9. Replace the Upwork placeholder with your profile URL. Commit and push. Pages republishes on its own.

`.nojekyll` is there so GitHub does not run the site through Jekyll.

The same folder can sit on any other free static host (Vercel or Netlify’s free tier) if you already use one. Do not add a framework preset or a build command. Publish the folder as static files.

## What the page refuses to invent

- No testimonials until a real client has said something you can quote.
- No review counts, stars, or “top rated.”
- No client logos.
- No view counts or other performance stats.
- No claim of years of experience. The about paragraph is the honest one: a new editor, building the reel one video at a time.
