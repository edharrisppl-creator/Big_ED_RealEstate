# Responsive and sharing checks

Tested in the Codex in-app browser on December 22, 2026.

- Pages: Home, About, Services, Classes, Contact.
- Layout sweep: 320, 390, 750, 960, 1025 and 1440 CSS-pixel viewport widths.
- All pages: document scroll width equals client width; no elements extend beyond the right edge.
- Scrolled all five pages through the footer at phone and tablet sizes. No broken images or horizontal overflow.
- Mobile menu: opens, closes with Escape, and releases the body scroll lock when resized to desktop.
- Shared links: every page declares the same absolute HTTPS logo URL for Open Graph and Twitter, with its own title, description and canonical URL.
- Static checks: local asset/link targets exist; inline scripts and site.js parse; git diff has no whitespace errors.

## Footer and image overlap follow-up

- Audited grid sibling bounds on all five pages at 320, 390, 767, 1023 and 1440 CSS-pixel widths: no intersecting grid siblings or horizontal page overflow.
- Checked image containment on all five pages at the reported intermediate desktop/tablet width: no images wider than their visible containers.
- Home class image and copy have an 84-pixel gap at the reported width. Removed the aspect-ratio/minimum-height combination that forced the image outside its column; applied the same containment fix to About portraits.
- Home footer height: 1,569 to 874 pixels at 320; 1,519 to 807 at 390; 938 to 551 at 767; 572 to 380 at 1023. All link groups remain available.
- Tightened the final callout and footer spacing; mobile link groups share two columns and tablets use three.

## Provider limitation

Webformafy embeds displayed “refused to connect” in the local preview. Submission and delivery were not verified. Direct links to each hosted form are provided below the embeds; direct phone and email links remain available. Confirm the forms on the public domain with the form provider.

Existing social previews may remain cached by the sharing service after deployment.
