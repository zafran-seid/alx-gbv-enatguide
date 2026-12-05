# EnatGuide

Recognize · Respond · Prevent — a gender-based violence (GBV) education prototype focused on helping young girls who may not have a trusted person to teach them about GBV, while also giving peers and supporters practical learning tools.

## Run it on Windows

Install Node.js 18 or newer. From this folder, open PowerShell and run:

```powershell
npm install
npm run dev
```

Open the local address printed by Vite. To create a static production build:

```powershell
npm run build
```

The production files are created in `dist/` and can be deployed to any static web host. There is no API server, MySQL, account, or native database module to configure.

## Included

- English, Amharic, and Afaan Oromoo interface and learning content.
- Recognize lessons and myth-or-fact cards.
- Eight fictional “What would you do?” scenarios with feedback and a next-situation flow.
- Practice page with a spin wheel: spin to get one of eight fictional situations (answer order is shuffled each time). The five Ds for bystanders sit below it.
- Ask EnatGuide: question-and-answer assistant. This prototype answers from the app's own reviewed lessons; a real RAG backend is the next step.
- Addis Ababa Safety Map with public-place search through OpenStreetMap. It does not contain verified incident records or show individual incident pins.
- Incident survey preview with broad area and category choices only. Responses are not saved, sent, or displayed on the map.
- Community learning survey, peer learning ideas, and a seven-day challenge. Survey responses are not saved or published in this prototype.
- Ethiopia support contacts with links to the listed public sources.
- Digital safety check on the Learn page.
- A seven-day community learning challenge.
- Light and dark themes, responsive layout, image credits, and accessible keyboard controls.
- Theme, language, and challenge progress are saved in this browser only. There is no backend, database, account system, or incident-report submission.

## Photo credits

- Community gathering: MosesBrown Phiri, [Unsplash photo page](https://unsplash.com/photos/lively-group-of-women-interacting-under-a-large-tree-DvEPn8j0xTo).
- Women speaking at a panel: Dwayne joe, [Unsplash photo page](https://unsplash.com/photos/two-women-speaking-on-a-panel-discussion--YPtOxnjxuA).

## Notes

- English, Amharic, and Afaan Oromoo translations are included. Please have fluent speakers review wording and local terminology before public use.
- Public place searches use OpenStreetMap's Nominatim service when a user submits a search. See its [usage policy](https://operations.osmfoundation.org/policies/nominatim/); this prototype does not use autocomplete and should not be used to search for personal or confidential information.
- EnatGuide is educational and cannot dispatch help. In an emergency, contact local emergency services directly. The listed numbers include links to their sources; availability may vary.

## Important before public use

EnatGuide is educational and cannot dispatch help. The support page intentionally avoids unverified local numbers. A qualified local team should confirm services and review the safety guidance. Fluent Amharic and Afaan Oromoo speakers should review the translations for local terminology and tone before public launch.
