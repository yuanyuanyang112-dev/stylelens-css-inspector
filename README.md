# StyleLens — Clean MV3 CSS Inspector, Tailwind & SVG Downloader



![StyleLens MV3 Demo](./stylelens-demo.gif)

A lightweight, privacy-first **Manifest V3 Chrome extension** for inspecting computed CSS, extracting full-page color & font palettes, converting elements to Tailwind classes, and downloading clean SVGs (fixing `currentColor` and missing `viewBox` bugs).

**[Install StyleLens Free on Chrome Web Store](https://chromewebstore.google.com/detail/jckkhfoklpimpcobbpojjlkldaflcmcf)** · **[Product Hunt Launch](https://www.producthunt.com/posts/stylelens-2)**

![StyleLens CSS Inspector](https://yuanyuanyang112-dev.github.io/stylelens-privacy/screenshot-1-css-inspector.jpg)

---

## Why StyleLens?

Many popular CSS inspectors and SVG downloaders broke during Chrome's Manifest V3 transition, haven't been updated in years, or inject intrusive popups with `<all_urls>` host permissions.

| Feature | Legacy CSS Peeper / CSS Viewer | StyleLens (MV3) |
|---|---|---|
| Manifest V3 native | Often broken or unupdated 3+ yrs | Yes — clean-room MV3 |
| Permissions | Broad `<all_urls>` / background access | Only `activeTab`, `scripting`, `storage` |
| Layout isolation | Global CSS can leak into pages | 100% Shadow DOM isolated |
| SVG exports | Often blank (`currentColor` / no `viewBox`) | Auto-fixes `xmlns`, `viewBox`, and `currentColor` |
| Ads / Tracking | Popups & analytics | Zero ads, zero analytics, 100% local |

![StyleLens Tailwind Export](https://yuanyuanyang112-dev.github.io/stylelens-privacy/screenshot-2-tailwind-export.jpg)

---

## Free vs Pro

- **Free forever:** Hover box-model inspector, `Space`-to-pin DOM walking (Parent/Child), 1-click Copy CSS, full-page color & font stack scanner, 3 individual SVG downloads/day, and 2 daily Tailwind conversions/day (starting in `v1.0.2`).
- **Optional Pro ($29 one-time, no subscription):** Unlimited Tailwind utility conversion, portable Component HTML+CSS snapshots, `:root` CSS Variables / `tailwind.config.js` / W3C Design Tokens JSON export, and unlimited batch SVG `.zip` archives.

![StyleLens Batch SVG ZIP](https://yuanyuanyang112-dev.github.io/stylelens-privacy/screenshot-4-svg-batch-zip.jpg)

---

## Included Open-Source Helper (`fix-svg-currentcolor.js`)

Want a quick no-extension DevTools snippet to extract clean inline SVGs from any webpage? Copy [`fix-svg-currentcolor.js`](./fix-svg-currentcolor.js) into Chrome DevTools Console and run `extractCleanSvgs()`.

---

## Guides & Privacy

- [CSS Peeper Alternative Guide](https://yuanyuanyang112-dev.github.io/stylelens-privacy/css-peeper-alternative.html)
- [CSS Viewer MV3 Alternative Guide](https://yuanyuanyang112-dev.github.io/stylelens-privacy/css-viewer-alternative.html)
- [Fix Blank SVG Downloads & currentColor](https://yuanyuanyang112-dev.github.io/stylelens-privacy/svg-downloader-chrome.html)
- [Privacy Policy](https://yuanyuanyang112-dev.github.io/stylelens-privacy/)

*The helper snippet in this repository is MIT licensed.*
