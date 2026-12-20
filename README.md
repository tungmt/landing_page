# **Build your portfolio with 's Magic Portfolio**

Magic Portfolio was built with [](https://once-ui.com) for [Next.js](https://nextjs.org). It requires Node.js v18.17+.

**1. Clone the repository**
```
git clone https://github.com/once-ui-system/magic-portfolio.git
```

**2. Install dependencies**
```
npm install
```

**3. Run dev server**
```
npm run dev
```

**4. Edit config**
```
src/app/resources/config
```

**5. Edit content**
```
src/app/resources/content (or content-i18n for localization)
```

**6. Create blog posts / projects**
```
Add a new .mdx file to src/app/[locale]/blog/posts or src/app/[locale]/work/projects
```

# **Features**

## ****
- All tokens, components & features of [](https://once-ui.com)

## **SEO**
- Automatic open-graph and X image generation with next/og
- Automatic schema and metadata generation based on the content file

## **Design**
- Responsive layout optimized for all screen sizes
- Timeless design without heavy animations and motion
- Endless customization options through [data attributes](https://once-ui.com/docs/theming)

## **Content**
- Render sections conditionally based on the content file
- Enable or disable pages for blog, work, gallery and about / CV
- Generate and display social links automatically
- Set up password protection for URLs

## **Localization (NEW)**
- Magic Portfolio now supports localization with the next-intl library
- See more info in resources/config.js

## Don't Jam

The Don't Jam project is listed on the home and work pages through
`src/app/[locale]/work/projects/en/dont-jam.mdx`. Its detail page is
`/work/dont-jam`, with images under `public/images/projects/dont-jam`.

The public privacy policy is served at `/dont-jam/privacy-policy` (no locale
prefix required). Edit `src/content/dont-jam/privacy-policy.md` to update it.
This page is public, server-rendered, and included in the sitemap. Keep the
policy consistent with the shipped app, especially if advertising is enabled
or its settings change.

### AdMob app verification

`public/app-ads.txt` is served as plain text at `/app-ads.txt`, without a
locale prefix. It authorizes Google to sell app advertising directly for
`pub-7716929580395932`, the publisher account in Don't Jam's configured AdMob
IDs. The file uses Google's documented three-field seller-record format.
Compare it with **AdMob > Apps > View all apps > app-ads.txt > How to set up
app-ads.txt** for your account before deploying; retain any additional fields
or seller records Google requires for your account.

Deploy this website, then confirm `https://www.tungmt.com/app-ads.txt`
returns HTTP 200 with the seller line, not an HTML page or an error. The
existing locale middleware excludes dotted paths, so this static file does
not need a translated page or middleware change. Make sure the app's public
App Store developer/marketing website points to the appropriate domain,
then use AdMob's **Verify app / Check for updates** controls and check the
crawl/verification status.

This file supports AdMob app verification; it does not initialize the
game's SDK, approve an unpublished app, resolve consent/network failures,
or guarantee ad inventory. Google demo ads should still be used to verify
the native integration independently.

## Matching Candy

The game is now titled **Matching Candy**, with twelve distinct candy items.
The existing playable URL `/games/matching-fruits` and bundle directory are
retained for compatibility. It embeds the release HTML5
bundle in `public/games/matching-fruits-build`; the game source is the sibling
`matching_item` Defold project. The browser build saves progress locally in
the browser. Ads and in-app purchases are not configured.

To update the game, run `tools/build_web.sh` from the `matching_item` project.
It runs the gameplay tests, bundles a release `wasm-web` build with the Bob
tool included in Defold.app (1.14.2 or later), and replaces the contents of
`public/games/matching-fruits-build` (including its `archive` directory). Test
the page and its assets before deploying. The bundle is included so the
website build does not need Defold.

## MDX rendering

Use `next-mdx-remote` 6 or later. The renderer keeps version 6's default
JavaScript-expression blocking enabled; do not disable it to render content.
Both npm and Yarn lockfiles include the version 6 dependency update.

# **Authors**

Connect with us on Threads or LinkedIn.

Lorant Toth: [Threads](https://www.threads.net/@lorant.one), [LinkedIn](https://www.linkedin.com/in/tothlorant/)  
Zsofia Komaromi: [Threads](https://www.threads.net/@zsofia_kom), [LinkedIn](https://www.linkedin.com/in/zsofiakomaromi/)

Localization added by [François Hernandez](https://github.com/francoishernandez)

# **Get involved**

- Join the [Design Engineers Club on Discord](https://discord.com/invite/5EyAQ4eNdS) and share your portfolio with us!
- Report a [bug](https://github.com/once-ui-system/magic-portfolio/issues/new?labels=bug&template=bug_report.md).

# **License**

Distributed under the CC BY-NC 4.0 License.
- Commercial usage is not allowed.
- Attribution is required.

See `LICENSE.txt` for more information.

# **Deploy with Vercel**
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fonce-ui-system%2Fmagic-portfolio&project-name=portfolio&repository-name=portfolio&redirect-url=https%3A%2F%2Fgithub.com%2Fonce-ui-system%2Fmagic-portfolio&demo-title=Magic%20Portfolio&demo-description=Showcase%20your%20designers%20or%20developer%20portfolio&demo-url=https%3A%2F%2Fdemo.magic-portfolio.com&demo-image=https%3A%2F%2Fonce-ui.com%2Fimages%2Ftemplates%2Fmagic-portfolio%2Fcover.jpg)