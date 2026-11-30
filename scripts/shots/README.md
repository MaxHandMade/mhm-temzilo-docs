# Documentation screenshots

`node scripts/shots/shots.mjs [--only wizard|checklist|admin|checkout|capacity] [--locale en|tr]`

Takes every screenshot used in the docs from a **local development site** running the documented MHM Temzilo version and
writes `static/img/docs/<group>/<name>-<locale>.webp` (admin 1280 px, customer checkout 390 px).

Needs: Node 20+, Google Chrome, the plugin's local Docker stack running. Defaults can be changed with `CHROME_PATH`,
`TEMZILO_SITE` (default `http://temzilo-dev.localhost`), `TEMZILO_COMPOSE` (default: the plugin checkout next to this one,
`../mhm-temzilo/docker/docker-compose.yml`), `TEMZILO_PRODUCT`, `TEMZILO_CAP_PRODUCT` and `TEMZILO_HIDE` (comma-separated
ids of debug products to keep off screen for the run).

It changes the dev site only for the duration of the run and undoes every change, also on error: a temporary admin user,
the admin language per pass, the site language for the customer passes, product names per language, the product and customer
names stored on open appointments and the closed-day notes (Turkish names on Turkish shots), a short "no bookable product"
state for the checklist shot, one guest test order per language (cancelled right after its screenshot), and for the capacity
shots a temporary capacity of 3 on `TEMZILO_CAP_PRODUCT` with one guest order on it (cancelled, capacity restored). Wizard
steps 3 and 5 open on `TEMZILO_PRODUCT`, so a product that keeps its own length shows that note.

Check every image before committing: all data must be fake.
