# ETERNAL REALM

Presentation website for a medieval fantasy sandbox RPG and its future Kickstarter campaign.

**Visit: https://iota-nine.github.io/eternal-realm-site/**

The new direction centres on connected maps: towns, villages, routes and dungeons. The intended freedom includes choosing where to settle and pursuing different lives, from adventuring to a trade or managing property. Politics, rulership and warfare are later ambitions.

The website distinguishes current prototype features from planned systems. Housing, crafting careers, property management and political gameplay are not presented as already playable. Future updates are intended to expand the world; no final map size, expansion schedule, release date or campaign target is announced.

## Pages and interactions

- English is the default language; `fr.html` provides the full French version.
- Place tabs show Valbrume, Aureval and the countryside.
- Career tabs distinguish prototype gameplay, planned features and long-term ambitions.
- The gallery opens actual prototype screenshots, including the Forge of the Fallen King.
- Navigation and tabs support keyboard use; the image viewer closes with Escape.
- Localised game overviews are available as text downloads.
- The sharing control uses native sharing or copies the canonical public URL when supported. It displays the URL when neither is available.

There are no collection forms, trackers, payments or account requirements. The Kickstarter campaign is in preparation; no campaign link is invented.

## Local preview

From the repository root:

```sh
python -m http.server 4173 --bind 127.0.0.1
```

Open http://127.0.0.1:4173.

## Editing

- `index.html` and `fr.html`: complete pages, metadata and localised tab content.
- `styles.css`: responsive layout and appearance.
- `app.js`: menus, tabs, image viewer and sharing.
- `assets/`: local artwork, screenshots and fonts.
- `eternal-realm-presentation.txt` and `eternal-realm-presentation-fr.txt`: downloadable overviews.

GitHub Pages publishes the root of `main`. The `.nojekyll` file keeps the site static.

## Images

The village evening image is key artwork, labelled as such. Location artwork and actual gameplay screenshots carry their own captions. Images are part of the ETERNAL REALM presentation; inclusion in this repository does not grant general permission to reuse them.
