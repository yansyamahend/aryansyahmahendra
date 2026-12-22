# Implement the Moments section in Aryansyah Mahendra’s portfolio

Work in the existing portfolio repository, yansyamahend/aryansyahmahendra. Implement the feature locally and verify the result. The published site uses GitHub Pages at /aryansyahmahendra/. Preserve existing changes, especially any recent About work. Leave commits, pushes, and deployment to me.

## Start with the project and the supplied materials

1. Read applicable repository instructions. Inspect the homepage, section headers, typography, design tokens, the shared About and Experience wrapper, navigation, active section logic, image handling, routing, and build scripts. Use the current local version as the reference.
2. Locate the supplied Moments-Kit folder. If only Moments-Codex.zip is present, extract its Moments-Kit folder into temporary working space outside the published files. Inspect moments.json, assets/ and preview.html. The preview is a standalone visual reference. Open it locally if browser tools are available. Integrate the section using the repo’s own components, scoped styles and content conventions. Keep the preview's document-wide styling, sample shell, and embedded data out of the production page.
3. Use only the provided local photographs. The kit contains all nine gallery items as WebP files in multiple widths. If the kit is unavailable, ask for it instead of inventing images. Do not send photos to external services.

## Navigation and visual design

- Add the navigation label “Moments” between “Experience” and “Writeups” in the existing desktop and mobile menus. Respect links from nested routes, active section highlighting, keyboard focus, sticky header offsets, and the repo’s base path.
- Add a semantic section with id="moments" and a visible h2 “Beyond the Code” after the entire profile wrapper containing Experience, before Writeups. Use aria-labelledby and the same anchor focus behavior as the other sections. Leave the existing profile grid untouched.
- Match the existing charcoal surface, off-white typography, soft blue accents, thin dividers, and section spacing. Follow the current heading and archive-link design, with “All moments” and a small right arrow. Use the site’s own content width, approximately 1120px on desktop. Keep the section clean with photographs directly above captions, no extra panels, hero copy, gradients, category tabs or separate pages.
- Show the three featured albums in JSON order. On wide screens use a single CSS grid row with tracks minmax(0, 1.5fr) minmax(0, .8fr) minmax(0, 1fr), gap roughly 20px. The photos' natural ratios give equal visual heights while preserving the entire frame. Use modest rounded corners and no text on top of photographs.
- Around 900px and below, place CyberFrontier across the full width. Position Hackta Camp and JCC below in a .8fr / 1fr grid. Adapt to the existing breakpoints. Use shortTitle and shortDetail where supplied on narrow phones. Keep the full album title in the accessible name. At 320px let the heading and action wrap cleanly.
- Put each event name, a small image icon with a dynamic count, and the muted detail line below the cover. All information must remain visible on touchscreens. Use restrained hover and keyboard focus treatments. Keep posters uncropped even on hover. Respect reduced motion.

## Use the supplied editorial choices

Read moments.json as the source of truth for cover IDs, order, labels, captions, alt text, dimensions and variants. Keep one production data source using the repository's native format. Source names below identify the original uploads. Use the corresponding WebP variants in assets/ at runtime.

| Album | Original files in display order | Treatment |
| --- | --- | --- |
| CyberFrontier 2026 | 23SG0188.JPG, 23SG0180.JPG, 23SG0564.JPG, _NDI0394.JPG, 23SG0570.JPG | Lead with the 3:2 live scoreboard photo. Keep the two stage handoff photos inside the album. End with the group shot. Best OSINT Analyst is a team award. |
| Hackta Camp 2026 | juara hackta B.jpg, juara hackta.jpg | Lead with the medal presentation. Preserve both full 4:5 posters, including their edges. Keep the original award text intact. |
| JCC 2025 | JCC2025.jpg | Keep the square frame and the Grand Final screen visible. The venue is Malang Creative Center. |
| School Days | waktu ma.png | Include only under All moments. The owner selected the generic title. Omit event, date, venue and ranking. Never enlarge beyond 311 × 554 CSS pixels. |

Keep the existing Hero portrait in place. ME ALMET.jpeg duplicates that portrait and is intentionally excluded from the gallery. Avoid inventing or transcribing extra personal details, phone numbers, or contact links from the posters.

## Album interactions and performance

- Each cover opens its album at the cover image. “All moments” opens one grouped index showing the four album titles and nine thumbnails. Clicking a thumbnail opens that exact image, and clicking a title opens its first image. Keep the current page location and scroll position.
- Use an accessible modal following the project’s dialog pattern or native dialog. Include a clear close button and an “All moments” action to return to the index. Show the uncropped full photo with object-fit: contain, caption, and album title. Only multi-photo albums need previous/next buttons, thumbnail strip, counter, arrow-key navigation, and horizontal swipe. Hide redundant controls for single images.
- Support Escape, Tab and Shift+Tab containment, focus restoration, touch gestures without blocking page zoom, and background scroll locking while open. Keep controls reachable in landscape and on small screens. Use readable text and visible focus rings.
- Each variant's src is relative to the kit. Use the repo's asset URL helper or imports for the actual site. Include intrinsic dimensions. Use role=cover sources with srcset and accurate sizes for the three initial covers, role=thumb for the index and strip, and role=max only when viewing a photo. Use lazy loading for offscreen covers. Keep the originals, zip, prompt, preview, and local test files out of the production build. Reuse existing dependencies where possible.

## Verify and finish

Run the available build, lint, and test commands. Inspect desktop, tablet, and mobile renders, including 1440, 1024, 768, 390 and 320px. Compare the integrated section with the reference and nearby sections. Verify all three covers, four album groups, nine images, navigation from subpages, touch and keyboard controls, focus return, and single-photo behavior. Confirm the title clears the header, the constrained layout does not overflow horizontally, and the browser does not initially download full-size album photos. Check production asset paths under the GitHub Pages base path.

Fix issues you find. Review the diff and report the files changed, checks actually run, limitations, and how to add a new album. Leave unrelated code, deployment settings, and the user’s source files intact.
