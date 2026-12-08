# Rifacimento casasordo.es e blueprint

- Sito: repo `deaf-house-web` (GitHub Pages, branch `main`, cartella radice, dominio `casasordo.es` via `CNAME`).
- Blueprint: repo `ha-blueprints-casa-sordos` (link di import usati dal capitolo 5).
- Lingua del sito e dei blueprint: spagnolo. Codice, commenti e commit: inglese.
- Hardware Zigbee: SMLIGHT SLZB-06P10U (Ethernet/PoE, via ZHA) al posto di Home Assistant Connect ZBT-2.
- Nomi dei file del sito invariati (`chapter1.html` … `colors.html`) per non rompere i link esistenti.
- Decisione: un solo repo. `deaf-house-web` diventa `casa-sordos`; i blueprint vanno in `blueprints/` (con la loro storia git). Il vecchio repo dei blueprint viene archiviato con un avviso.
- Branch di lavoro: `redesign-taste` (`main` è protetto).

## 1. Contenuti

- [x] Verifica dei fatti (backup su HA Green, Google Drive, etichette UI, Hue, Nabu Casa, prezzi, SLZB-06P10U, Ei170RF, entità ZHA)
- [x] Codice colori unico e coerente (sito + blueprint)
- [x] Testo spagnolo corretto per tutte le pagine (`docs/contenido.md`)

## 2. Blueprint

- [x] Riscrittura dei 7 blueprint (sintassi attuale, ripristino luci, input in sezioni, notifiche, filtri per device_class)
- [x] Validazione YAML e revisione (da provare su un Home Assistant reale)
- [x] README aggiornato (7 blueprint, pulsanti di import, codice colori)

## 3. Sito

- [x] Deal del design con la skill taste (tipo, palette, font, hero, momenti)
- [x] Home page (prima versione)
- [ ] Immagini nuove (stanze illuminate con i colori degli avvisi, dispositivi) al posto delle foto Wikimedia
- [x] Pagine guida (capitoli 1-5, copie di sicurezza, Nabu Casa, colori)
- [ ] Video Remotion senza audio, solo testo (intro + 5 passi, storyboard in `docs/videos-storyboard.md`)
- [ ] Inserimento di immagini nuove e video nel sito
- [ ] Controlli della skill (copy-lint, consistency, check, perf) e gate

## 4. Consegna

- [ ] Branch `redesign-taste` e commit del sito
- [ ] Blueprint in `blueprints/` con la loro storia git (subtree) e le modifiche
- [ ] Rinomina del repo in `casa-sordos` e push
- [ ] Pull request verso `main`
- [ ] README del vecchio repo con avviso (l'utente lo archivia)
- [ ] Verifica della pubblicazione su GitHub Pages dopo il merge
