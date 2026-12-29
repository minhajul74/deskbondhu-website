# DeskBondhu website

The website for [DeskBondhu](https://github.com/minhajul74/DeskBondhu), a free remote desktop app for Windows. It is plain HTML, CSS and JavaScript, so there is nothing to install or build.

## See it on your PC

Double-click `index.html`. It opens in your browser.

## Change something

| What | Where |
| --- | --- |
| Download link | `DOWNLOAD_URL` in `config.js` |
| Key for the suggestion box | `WEB3FORMS_KEY` in `config.js` |
| LinkedIn link | `LINKEDIN_URL` in `config.js` |
| Creator photo | Put a square picture in `images`, then set `PROFILE_PHOTO` in `config.js` |
| Text and email address | `index.html` |
| Colours and layout | `style.css` |
| App pictures | Replace the files in `images`, keeping the same names |
| Browser tab icon | `favicon.ico` |
| Picture shown when the link is shared | `images/preview.png` |
| Page address and date for search engines | `sitemap.xml` |
| App facts for search engines | The `application/ld+json` part of `index.html` |

While a setting is empty, the site says "coming soon" in that place.

After you change `config.js`, `style.css` or `script.js`, raise the number in all three `?v=` links in `index.html`, for example from `?v=2` to `?v=3`. Browsers keep old copies of these files, and a new number makes them load the new ones. A change can still take about 10 minutes to show.

## Turn on the suggestion box

1. Open [web3forms.com](https://web3forms.com) and create an access key with the email address that should get the comments.
2. Copy the key from the email they send you.
3. Paste it into `WEB3FORMS_KEY` in `config.js` and save.
4. Send one test comment from the site and check your inbox and spam folder.

This key is meant to be public, so it can stay in the code. The free plan allows 250 comments a month (December 2026). A hidden field and the service's own filter stop most spam.

## Publish with GitHub Pages

1. Push these files to a public repository.
2. Open **Settings**, then **Pages**. Under **Branch**, choose `main` and `/ (root)`, then **Save**.
3. The address is [deskbondhu.com](https://deskbondhu.com), set in the `CNAME` file. Add the [DNS records GitHub asks for](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) where the domain was bought, then turn on **Enforce HTTPS**.

## Font

[Inter](https://rsms.me/inter/), under the SIL Open Font License (`fonts/inter-license.txt`).
