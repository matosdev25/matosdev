# Seasonal presentation

The Christmas Drop 2026 presentation is active by default. Set `MATOSDEV_SEASON=usual` in the build and server environments to restore the regular presentation. Rebuild and restart after changing it because the localized home pages are prerendered. `lib/season.ts` owns that choice and provides the Christmas image paths. `app/layout.tsx` writes the selected value to `html[data-season]`.

Season is independent of the existing `html[data-theme]` light and night preference and of the `/es` and `/en` routes. The Christmas presentation uses its own dark palette in both theme settings. There is no automatic date switch.

The official Christmas logo in `public/images/christmas/official-logo.webp` is a direct crop of the supplied `christmas-reference.png`. It was not recreated. The six linked portfolio previews in `public/assets/projects/*/site-preview.webp` are optimized screenshots of the corresponding public project sites. Projects without a working public page appear in the archive without an outbound link.

The Christmas campaign copy, prices, end date, project links and contact details are centralized in `data/christmas-campaign.ts`. The approved promotional scope is listed on each offer; its final scope is agreed with each client over WhatsApp. The V3 review and full-page captures are documented in `docs/christmas-drop-v3-review.md`.
