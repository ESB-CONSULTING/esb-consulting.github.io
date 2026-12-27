# ESB 4.0 website

Website of ESB 4.0 – Environment Business Strategy (esbconsulting.gr), in English and Greek. Plain files: nothing to install or build.

## Where to edit

| To change | Open |
| --- | --- |
| English text | `index.html` |
| Greek text | `el/index.html` |
| Colours and layout | `assets/style.css` |
| Light beams and page changes | `assets/site.js` |
| Pictures of the services | `films/` |
| Balance sheets | `balance-sheets/index.html` and `el/balance-sheets/index.html` |

**Add a video:** put the file in `films/`, for example `films/esg.mp4`. Then open `assets/site.js` and write its name at the top: `{ id: 'esg', video: 'films/esg.mp4', focus: .5 }`. The picture shows until the video starts.

The folders `aboutus`, `our-services-esb-4-0`, `why-choose-us-esb` and `contact-us` only forward old links to the new pages.

## Before esbconsulting.gr moves here

1. Proofread the Greek text.
2. Add the 2023 balance sheet to `balance-sheets/` and update its link. It still points to the current website and will stop working after the move.
3. Check the licence of the pictures in `films/`. They are stills from Canva library videos.
4. In the repository, open Settings, then Pages. Publish from the `main` branch and enter the domain.
5. Update the DNS records with your domain provider. Keep the email (MX) records unchanged.

## Credits

Fonts: Geologica and Sofia Sans Extra Condensed (SIL Open Font License, `assets/fonts/OFL.txt`).
