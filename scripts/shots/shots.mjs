// Documentation screenshots for MHM Temzilo, taken from a local dev site running the documented version.
//
//   node scripts/shots/shots.mjs [--only <group>] [--locale en|tr] [--shots <name>[,<name>]]
//
// Groups: wizard, checklist, admin, checkout, capacity. Output: static/img/docs/<group>/<name>-<locale>.webp
// (the capacity group writes into checkout/ and admin/). `--shots` writes only the named images of the group.
// TEMZILO_IDS: the ids of the four demo services in the order counselling, consultation, lesson, dental (they change
// each time the demo is seeded); PRODUCT and CAP_PRODUCT follow them.
//
// What it touches on the DEV site (every change is undone in `finally`, also on error):
// - creates admin user `docs` (random password generated here, passed to wp-cli via env, never written) and deletes it;
// - sets that user's `locale` meta per pass (en_US / tr_TR) — admin screens follow it;
// - switches the SITE language for the customer passes (front end follows the site, not the user) and restores it;
// - TEMZILO_HIDE (comma-separated product ids, default none): debug/test products that must not appear on screen are
//   made non-bookable and their open appointments set to cancelled for the run; exact values restored;
// - `checklist`: marks every bookable product non-bookable for one shot, then restores the exact previous values;
// - renames the products in PRODUCT_NAMES per locale and restores the original titles; their demo location and policy
//   texts, the site's date/time format and the bank-transfer / pay-on-site titles follow the locale too (TEXT_TR,
//   FORMATS, GATEWAY_TITLES); exact values restored;
// - `admin`: open appointments (confirmed/held) keep the product and customer name they were booked with, so their
//   `product_name` follows PRODUCT_NAMES and, in Turkish, the sample customer names become Turkish; closed-day notes
//   follow NOTES per locale, stored appointment locations follow TEXT_TR; exact values restored; the dental service gets
//   own hours (Tuesday and Thursday) for the Working hours page, then its previous value back;
// - `checkout`: places one guest bank-transfer order with fake `qa-` data for the "order received" shot, then cancels it;
// - `capacity`: sets CAP_PRODUCT's capacity to CAP seats, places one guest bank-transfer order on it (so one time shows
//   fewer seats left and the Appointments list shows the Booked column), takes the shots, cancels the order and restores
//   the capacity field exactly (absent stays absent).
// It never reads secrets. Data on screen must be fake: check every image before committing.
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = join(ROOT, 'static', 'img', 'docs');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const SITE = process.env.TEMZILO_SITE || 'http://temzilo-dev.localhost';
// The plugin checkout next to this one (public repo name); set TEMZILO_COMPOSE when your folder is named differently.
const COMPOSE = process.env.TEMZILO_COMPOSE || join(ROOT, '..', 'mhm-temzilo', 'docker', 'docker-compose.yml');
// Wizard steps 3/5, product tab and the checkout shots use PRODUCT: 45 min (store default 30), per slot, up to 3 times.
const IDS = (process.env.TEMZILO_IDS || '43,44,45,46').split(',').map((x) => x.trim());
const PRODUCT = process.env.TEMZILO_PRODUCT || IDS[2];
// Capacity shots: a single-time product that gets CAP seats for the run.
const CAP_PRODUCT = process.env.TEMZILO_CAP_PRODUCT || IDS[1];
const CAP = 3;
const HIDE = (process.env.TEMZILO_HIDE || '').split(',').map((x) => x.trim()).filter((x) => /^\d+$/.test(x));
const LOCALES = { en: 'en_US', tr: 'tr_TR' };
// Product names shown in screenshots, per locale (dev demo data is English). Originals are restored at the end.
const byId = (names) => Object.fromEntries(IDS.map((id, i) => [id, names[i]]));
const PRODUCT_NAMES = {
  en: byId(['Counselling session (45 min)', 'Consultation (60 min)', 'Private lesson (45 min)', 'Dental check-up (30 min)']),
  tr: byId(['Danışmanlık seansı (45 dk)', 'Görüşme (60 dk)', 'Özel ders (45 dk)', 'Diş kontrolü (30 dk)']),
};
// One service with own hours, so that the Working hours page shows the list of such services.
const OWN_HOURS = JSON.stringify([1, 3].reduce((week, day) => { week[day] = [{ from: '14:00', to: '19:00' }]; return week; }, Array.from({ length: 7 }, () => [])));
// Demo free text (product location and policy, stored appointment locations) in Turkish on Turkish shots.
const TEXT_TR = {
  'Sample Practice, 1 Example Street': 'Örnek Muayenehane, Örnek Sokak 1',
  'Sample Office, 1 Example Street': 'Örnek Ofis, Örnek Sokak 1',
  'Sample Study Room, 1 Example Street': 'Örnek Çalışma Odası, Örnek Sokak 1',
  'Sample Dental Practice, 1 Example Street': 'Örnek Diş Kliniği, Örnek Sokak 1',
  'Free cancellation up to 24 hours before.': '24 saat öncesine kadar ücretsiz iptal.',
  'Free cancellation up to 12 hours before.': '12 saat öncesine kadar ücretsiz iptal.',
  'Please let us know in advance if you cannot attend.': 'Gelemeyeceksen lütfen önceden haber ver.',
};
const textFor = (v, loc) => (loc === 'tr' ? TEXT_TR[v] || v : v);
const TEXT_META = ['_mhmappt_location', '_mhmappt_policy'];
// Date and time format per locale (the front end and the admin follow the WordPress settings).
const FORMATS = { en: { date_format: 'F j, Y', time_format: 'g:i a' }, tr: { date_format: 'j F Y', time_format: 'H:i' } };
// Payment method titles per locale (wizard step 4 lists the enabled ones by title).
const GATEWAY_TITLES = { en: { bacs: 'Bank transfer', cod: 'Pay on site' }, tr: { bacs: 'Havale/EFT', cod: 'İşletmede ödeme' } };
const getGatewayTitles = () => JSON.parse(wp(`eval "$PHP"`, {
  PHP: `$t = array(); foreach (array('bacs','cod') as $g) { $o = get_option("woocommerce_{$g}_settings"); if (is_array($o) && isset($o['title'])) { $t[$g] = $o['title']; } } echo wp_json_encode((object) $t);`,
}));
const setGatewayTitles = (titles) => wp(`eval "$PHP"`, {
  PHP: `foreach (json_decode(getenv('T'), true) as $g => $title) { $o = get_option("woocommerce_{$g}_settings"); if (is_array($o)) { $o['title'] = $title; update_option("woocommerce_{$g}_settings", $o); } }`,
  T: JSON.stringify(titles),
});
// Sample customer names on Turkish admin shots ("Sample Customer 3" → "Örnek Müşteri 3").
const customerName = (name, loc) => (loc === 'tr' ? String(name).replace(/^Sample Customer/, 'Örnek Müşteri') : name);
// Closed-day notes are free text: a demo marker is dropped, known notes are translated, anything else gets a neutral note.
const NOTES = {
  en: { 'Extra working day': 'Extra working day', 'Annual leave': 'Annual leave' },
  tr: { 'Extra working day': 'Ek çalışma günü', 'Annual leave': 'Yıllık izin' },
};
const noteFor = (note, loc) => {
  const bare = String(note).replace(/^\[demo\]\s*/, '');
  const key = Object.keys(NOTES.tr).find((k) => k === bare || NOTES.tr[k] === bare);
  return NOTES[loc][key] || (loc === 'en' ? 'Day off' : 'İzin günü');
};

const args = process.argv.slice(2);
const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null;
const onlyLocale = args.includes('--locale') ? args[args.indexOf('--locale') + 1] : null;
const onlyShots = args.includes('--shots') ? args[args.indexOf('--shots') + 1].split(',') : null;
const want = (g) => !only || only === g;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function wp(cmd, env = {}) {
  return execFileSync('docker', ['compose', '-f', COMPOSE, 'exec', '-T', ...Object.keys(env).flatMap((k) => ['-e', k]), 'wpcli', 'sh', '-c', `wp --allow-root ${cmd}`], {
    env: { ...process.env, ...env, MSYS_NO_PATHCONV: '1' },
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
}

// Reads rows of a plugin table as a JSON string (`cols` include id) / writes such rows back by id (every column but id).
// Values travel through env, never through the shell command line.
const getRows = (table, cols, where) => wp(`eval "$PHP"`, {
  PHP: `global $wpdb; echo wp_json_encode($wpdb->get_results("SELECT ${cols} FROM {$wpdb->prefix}mhmappt_${table} WHERE ${where}"));`,
});
const setRows = (table, json) => wp(`eval "$PHP"`, {
  PHP: `global $wpdb; foreach (json_decode(getenv('ROWS'), true) as $r) { $id = (int) $r['id']; unset($r['id'], $r['product_id']); $wpdb->update($wpdb->prefix . 'mhmappt_${table}', $r, array('id' => $id)); }`,
  ROWS: json,
});
// Product meta read/restore that keeps "absent" absent.
const getMeta = (id, key) => wp(`eval "echo (string) get_post_meta(${Number(id)}, '${key}', true);"`);
// Deleting is idempotent (delete_post_meta on an absent key is not an error), so a restore may run more than once.
const restoreMeta = (id, key, value) => (value === ''
  ? wp(`eval "delete_post_meta(${Number(id)}, '${key}');"`)
  : wp(`post meta update ${Number(id)} ${key} "$V"`, { V: value }));

// Free time buttons of the active day (selected ones carry .is-selected; with seats the button also shows "N seats left").
const FREE_TIMES = '.mhmtemzilo-picker__time:not([disabled]):not(.is-selected)';

async function main() {
  const password = randomBytes(18).toString('base64url');
  const undo = [];
  const siteLocale = wp("eval 'echo get_locale();'");
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new' });
  const files = [];
  try {
    wp('user create docs docs@example.test --role=administrator --display_name=Docs --user_pass="$DOCS_PASS" --porcelain', { DOCS_PASS: password });
    undo.push(() => wp('user delete docs --reassign=1 --yes'));
    const originalNames = Object.fromEntries(Object.keys(PRODUCT_NAMES.en).map((id) => [id, wp(`post get ${id} --field=post_title`)]));
    undo.push(() => { for (const [id, name] of Object.entries(originalNames)) wp(`post update ${id} --post_title="$NAME"`, { NAME: name }); });
    const originalText = Object.keys(PRODUCT_NAMES.en).flatMap((id) => TEXT_META.map((key) => [id, key, getMeta(id, key)]));
    undo.push(() => { for (const [id, key, v] of originalText) restoreMeta(id, key, v); });
    const originalFormats = Object.fromEntries(Object.keys(FORMATS.en).map((k) => [k, wp(`option get ${k}`)]));
    undo.push(() => { for (const [k, v] of Object.entries(originalFormats)) wp(`option update ${k} "$V"`, { V: v }); });
    const originalGateways = getGatewayTitles();
    undo.push(() => setGatewayTitles(originalGateways));
    if (HIDE.length) {
      const enabled = Object.fromEntries(HIDE.map((id) => [id, getMeta(id, '_mhmappt_enabled')]));
      undo.push(() => { for (const [id, v] of Object.entries(enabled)) restoreMeta(id, '_mhmappt_enabled', v); });
      for (const id of HIDE) wp(`post meta update ${id} _mhmappt_enabled no`);
      const hidden = getRows('reservations', 'id, product_id, status', `product_id IN (${HIDE.join(',')}) AND status IN ('confirmed','held')`);
      undo.push(() => setRows('reservations', hidden));
      setRows('reservations', JSON.stringify(JSON.parse(hidden).map((r) => ({ id: r.id, status: 'cancelled' }))));
    }
    const page = await browser.newPage();
    let resOriginal = null;
    let excOriginal = null;
    const shot = async (group, name, locale, opts = {}) => {
      if (onlyShots && !onlyShots.includes(name)) return;
      const dir = join(OUT, group);
      mkdirSync(dir, { recursive: true });
      const file = join(dir, `${name}-${locale}.webp`);
      await page.addStyleTag({ content: '#wpadminbar{display:none!important}html.wp-toolbar{padding-top:0!important}' + (opts.css || '') });
      await sleep(400);
      if (opts.selector) {
        const el = await page.$(opts.selector);
        await el.screenshot({ path: file, type: 'webp', quality: 85 });
      } else {
        await page.screenshot({ path: file, type: 'webp', quality: 85, fullPage: !!opts.full });
      }
      files.push(file.replace(ROOT, '.'));
    };
    const go = async (path, w = 1280, h = 900, wait = 1800) => {
      await page.setViewport({ width: w, height: h });
      await page.goto(SITE + path, { waitUntil: 'networkidle2' });
      await sleep(wait);
    };

    await page.goto(`${SITE}/wp-login.php`, { waitUntil: 'networkidle2' });
    await page.type('#user_login', 'docs');
    await page.type('#user_pass', password);
    await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle2' }), page.click('#wp-submit')]);

    // Guest checkout helpers (front end, 390 px).
    const openCheckout = async (guest, productId) => {
      const g = await guest.newPage();
      await g.setViewport({ width: 390, height: 844 });
      await g.goto(`${SITE}/?add-to-cart=${productId}`, { waitUntil: 'networkidle2' });
      const co = wp("eval 'echo wp_make_link_relative(wc_get_checkout_url());'");
      await g.goto(SITE + co, { waitUntil: 'networkidle2' });
      await g.waitForSelector('.mhmtemzilo-picker', { timeout: 20000 });
      await sleep(2000);
      return g;
    };
    const fillBilling = async (g) => {
      const fill = async (sel, v) => { const h = await g.$(sel); if (h) { await h.click({ clickCount: 3 }); await h.type(v); } };
      await fill('#email', 'qa-customer@example.test');
      await fill('#billing-first_name', 'Qa');
      await fill('#billing-last_name', 'Customer');
      await fill('#billing-address_1', 'Example street 1');
      await fill('#billing-city', 'Istanbul');
      await fill('#billing-postcode', '34000');
      if (await g.$('#billing-state')) {
        const v = await g.evaluate(() => [...document.querySelectorAll('#billing-state option')].map((o) => o.value).find((x) => x));
        if (v) await g.select('#billing-state', v);
      }
      await sleep(1500);
    };
    const placeBankOrder = async (g) => {
      await g.evaluate(() => document.querySelector('input[value="bacs"]')?.click());
      await sleep(800);
      await Promise.all([g.waitForNavigation({ waitUntil: 'networkidle2', timeout: 60000 }), g.click('.wc-block-components-checkout-place-order-button')]);
      await sleep(2000);
      const orderId = (g.url().match(/order-received[=/](\d+)/) || [])[1];
      const cancel = () => wp(`eval '$o=wc_get_order(${Number(orderId)}); if($o && !$o->has_status("cancelled")){$o->update_status("cancelled","Docs screenshot order");}'`);
      if (orderId) undo.push(cancel);
      return { orderId, cancel };
    };
    const pickerShot = async (g, name, loc, sel = '.mhmtemzilo-picker') => {
      const dir = join(OUT, 'checkout');
      mkdirSync(dir, { recursive: true });
      const file = join(dir, `${name}-${loc}.webp`);
      // WooCommerce snackbar notices ("quantity changed to 2") float over the picker: hide them for the shot.
      await g.addStyleTag({ content: '.wc-block-components-notices__snackbar,.wc-block-components-notice-snackbar-list{display:none!important}' });
      await g.evaluate((s) => document.querySelector(s)?.scrollIntoView({ block: 'start' }), sel || 'body');
      await sleep(300);
      const el = sel ? await g.$(sel) : null;
      await (el || g).screenshot({ path: file, type: 'webp', quality: 85 });
      files.push(file.replace(ROOT, '.'));
    };
    const withSiteLanguage = async (wpLocale, fn) => {
      wp(`site switch-language ${wpLocale}`);
      try { await fn(); } finally { wp(`site switch-language ${siteLocale}`); }
    };

    for (const [loc, wpLocale] of Object.entries(LOCALES)) {
      if (onlyLocale && onlyLocale !== loc) continue;
      wp(`user meta update docs locale ${wpLocale}`);
      for (const [id, name] of Object.entries(PRODUCT_NAMES[loc])) wp(`post update ${id} --post_title="$NAME"`, { NAME: name });
      for (const [id, key, v] of originalText) if (v !== '') wp(`post meta update ${id} ${key} "$V"`, { V: textFor(v, loc) });
      for (const [k, v] of Object.entries(FORMATS[loc])) wp(`option update ${k} "$V"`, { V: v });
      setGatewayTitles(Object.fromEntries(Object.entries(GATEWAY_TITLES[loc]).filter(([g]) => g in originalGateways)));

      if (want('wizard')) {
        for (let s = 0; s <= 5; s++) {
          // Steps 3 and 5 open on PRODUCT (45 min, store default 30): step 3 shows the "keeps its own length" note and the
          // summary shows the product's own length, as the wizard page describes for a re-run.
          const pick = s === 3 || s === 5 ? `&product=${PRODUCT}` : '';
          await go(`/wp-admin/admin.php?page=mhmtemzilo-setup&step=${s}${pick}`);
          await shot('wizard', `step-${s}`, loc);
        }
      }
      if (want('checklist')) {
        const ids = wp("post list --post_type=product --meta_key=_mhmappt_enabled --meta_value=yes --field=ID").split(/\s+/).filter(Boolean);
        try {
          for (const id of ids) wp(`post meta update ${id} _mhmappt_enabled no`);
          await go('/wp-admin/admin.php?page=mhm-temzilo');
          await shot('checklist', 'checklist', loc, { selector: '.mhmtemzilo-checklist' });
        } finally {
          for (const id of ids) wp(`post meta update ${id} _mhmappt_enabled yes`);
        }
      }
      const localiseAdminData = () => {
        // Booked appointments keep their own product/customer name: set the per-locale names for this pass.
        if (!resOriginal) {
          resOriginal = getRows('reservations', 'id, product_id, product_name, customer_name, location_text', "status IN ('confirmed','held')");
          undo.push(() => setRows('reservations', resOriginal));
          excOriginal = getRows('exceptions', 'id, note', "note <> ''");
          undo.push(() => setRows('exceptions', excOriginal));
        }
        const rows = JSON.parse(resOriginal).map((r) => ({
          id: r.id,
          product_name: PRODUCT_NAMES[loc][r.product_id] || r.product_name,
          customer_name: customerName(r.customer_name, loc),
          location_text: textFor(r.location_text, loc),
        }));
        setRows('reservations', JSON.stringify(rows));
        setRows('exceptions', JSON.stringify(JSON.parse(excOriginal).map((r) => ({ id: r.id, note: noteFor(r.note, loc) }))));
      };
      if (want('admin')) {
        localiseAdminData();
        await go('/wp-admin/admin.php?page=mhm-temzilo');
        await shot('admin', 'appointments', loc);
        const rid = wp("db query \"SELECT id FROM wp_mhmappt_reservations WHERE status='confirmed' AND order_id IS NOT NULL ORDER BY starts_at ASC LIMIT 1\" --skip-column-names")
          || wp("db query \"SELECT id FROM wp_mhmappt_reservations WHERE status='confirmed' ORDER BY id DESC LIMIT 1\" --skip-column-names");
        await go(`/wp-admin/admin.php?page=mhmtemzilo-appointment&id=${rid}`);
        await shot('admin', 'appointment-detail', loc);
        const ownBefore = getMeta(IDS[3], '_mhmappt_hours');
        const restoreOwn = () => restoreMeta(IDS[3], '_mhmappt_hours', ownBefore);
        undo.push(restoreOwn);
        wp(`post meta update ${IDS[3]} _mhmappt_hours "$V"`, { V: OWN_HOURS });
        await go('/wp-admin/admin.php?page=mhmtemzilo-schedule');
        await shot('admin', 'working-hours', loc, { full: true });
        restoreOwn();
        await go('/wp-admin/admin.php?page=mhmtemzilo-settings');
        await shot('admin', 'settings', loc, { full: true });
        await go(`/wp-admin/post.php?post=${PRODUCT}&action=edit#mhmtemzilo_product_data`, 1280, 900, 3000);
        await page.evaluate(() => document.querySelector('.mhmtemzilo_options a, li[class*="mhmtemzilo"] a')?.click());
        await sleep(800);
        await shot('admin', 'product-tab', loc, { selector: '#woocommerce-product-data' });
      }
      if (want('checkout')) {
        await withSiteLanguage(wpLocale, async () => {
          const guest = await browser.createBrowserContext();
          const g = await openCheckout(guest, PRODUCT);
          await pickerShot(g, 'picker-empty', loc);
          await fillBilling(g);
          await g.click('.wc-block-components-checkout-place-order-button');
          await sleep(2500);
          await pickerShot(g, 'picker-error', loc);
          await g.evaluate(async (FREE) => {
            const pk = document.querySelector('.mhmtemzilo-picker');
            const slots = () => [...pk.querySelectorAll(FREE)];
            // Earlier runs (or the other locale's order) may hold times on the first day: move to a day with 3+ free times.
            for (const d of [...pk.querySelectorAll('.mhmtemzilo-picker__day:not([disabled])')]) {
              if (slots().length >= 3) break;
              d.click(); await new Promise((r) => setTimeout(r, 1500));
            }
            slots()[1].click(); await new Promise((r) => setTimeout(r, 1200));
            // The chosen button now carries .is-selected and drops out of slots(): the next free time is slots()[1] again.
            slots()[1].click(); await new Promise((r) => setTimeout(r, 2500));
          }, FREE_TIMES);
          await pickerShot(g, 'picker-two-hours', loc);
          const { orderId, cancel } = await placeBankOrder(g);
          await pickerShot(g, 'order-received', loc, '.mhmtemzilo-appointment');
          // Cancel now, not at the end: the held times (and the per-visitor hold quota) must be free for the next order.
          if (orderId) cancel();
          await guest.close();
        });
      }
      if (want('capacity')) {
        const capOriginal = getMeta(CAP_PRODUCT, '_mhmappt_capacity');
        // Restored in this block's `finally`; the undo entry is the safety net if the process dies before it.
        undo.push(() => restoreMeta(CAP_PRODUCT, '_mhmappt_capacity', capOriginal));
        wp(`post meta update ${CAP_PRODUCT} _mhmappt_capacity ${CAP}`);
        let order = null;
        try {
          await withSiteLanguage(wpLocale, async () => {
            // First guest books one seat of the first free time on the first day shown.
            const guest = await browser.createBrowserContext();
            const g = await openCheckout(guest, CAP_PRODUCT);
            await fillBilling(g);
            await g.evaluate((FREE) => document.querySelector(`.mhmtemzilo-picker ${FREE}`)?.click(), FREE_TIMES);
            await sleep(1500);
            order = await placeBankOrder(g);
            await guest.close();
            // Second guest sees that time with one seat fewer than the others.
            const guest2 = await browser.createBrowserContext();
            const g2 = await openCheckout(guest2, CAP_PRODUCT);
            await pickerShot(g2, 'picker-seats', loc);
            await guest2.close();
          });
          localiseAdminData();
          await go('/wp-admin/admin.php?page=mhm-temzilo');
          await shot('admin', 'appointments-capacity', loc, { selector: '.mhmtemzilo-appointments__table' });
          await go(`/wp-admin/post.php?post=${CAP_PRODUCT}&action=edit#mhmtemzilo_product_data`, 1280, 900, 3000);
          await page.evaluate(() => document.querySelector('.mhmtemzilo_options a, li[class*="mhmtemzilo"] a')?.click());
          await sleep(800);
          await shot('admin', 'product-capacity', loc, { selector: '#woocommerce-product-data' });
        } finally {
          if (order?.orderId) order.cancel();
          restoreMeta(CAP_PRODUCT, '_mhmappt_capacity', capOriginal);
        }
      }
    }
  } finally {
    await browser.close();
    for (const fn of undo.reverse()) {
      try { fn(); } catch (e) { console.error('UNDO FAILED:', e.message); process.exitCode = 1; }
    }
  }
  console.log(files.join('\n'));
  console.log(`${files.length} images`);
}

main().catch((e) => { console.error(e); process.exit(1); });
