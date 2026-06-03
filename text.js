/**
 * Per-proposal copy and structured data. Edit this file (or swap for another client folder)
 * when generating a new proposal. Layout and behavior: HTML, proposal.css, proposal.js.
 *
 * Loaded dynamically by proposal.js: after the password gate (or immediately if already unlocked);
 * if the gate is shown with locale `en`, text.js loads first so English `meta.title` lives only here.
 * Keep `password`, `nav.aria_label`, `meta.title`, and `assets.client_logo_alt` in sync with
 * GATE_ONLY_COPY_HU in proposal.js (Hungarian gate chrome before this file loads for `hu`).
 *
 * Other locales: merge on top of `hu` in proposal.js (`mergeDeep`). Add only keys you have
 * translated; missing keys stay Hungarian until filled in.
 */
window.PROPOSAL_TEXT = {
  hu: {
    lang: 'hu',
    meta: {
      title: '49x · Árajánlat · HCC',
    },
    nav: {
      aria_label: 'Navigáció',
      link_understanding: 'Megértésünk',
      link_solutions: 'Megoldások',
      link_pricing: 'Árazás',
      link_timeline: 'Idővonal',
    },
    password: {
      label: 'Kérem, adja meg a jelszót',
      placeholder: 'Jelszó',
      error: 'Hibás jelszó',
      continue: 'Tovább',
    },
    aria: {
      page_zoom_trigger: 'Betűméret — megjeleníti a nagyítás csúszkát',
      page_zoom_group: 'Nagyítás foka',
      page_zoom_tick_0: 'Alap méret',
      page_zoom_tick_1: 'Nagyobb',
      page_zoom_tick_2: 'Legnagyobb',
      zoom_step_descriptions: ['Normál nagyítás', 'Nagyobb nagyítás', 'Legnagyobb nagyítás'],
    },
    assets: {
      client_logo_alt: 'HCC',
    },
    hero: {
      eyebrow: 'Ajánlat',
      title_html:
        'HCC<br />\n      <span class="dim">Pénzügy&nbsp;Platform</span><br />',
      sub:
        'Központi pénzügyi adatközpont az összes üzletág bevételeinek és költségeinek strukturált gyűjtésére — a meglévő HCC Bills rendszerre építve.',
      meta_html:
        '<span><strong>Készült</strong> 2026. június 3.</span>\n      <span><strong>Érvényesség</strong> 21 nap</span>',
    },
    sections: {
      situation: {
        eyebrow: '01 · Megértésünk',
        title: 'A jelenlegi helyzet.',
        lead:
          'A HCC több üzletágban működtet jelentős járműparkot és kapcsolódó költségstruktúrát. A pénzügy ma szétszórt forrásokból dolgozik — nincs egy hely, ahová az összes üzletág adata dinamikusan beérkezne.',
      },
      solutions: {
        eyebrow: '02 · Megoldások',
        title: 'Pénzügyi adatközpont két fázisban.',
        lead:
          'Az 1. fázis felépíti a strukturált adatbázist és az érkeztető pipeline-okat. A 2. fázis erre épül kimutatásokkal és döntéstámogatással.',
      },
      pricing: {
        eyebrow: '03 · Árazás',
        title: 'Árazás.',
        lead: 'Az 1. fázis fejlesztési díja és havi üzemeltetése az alábbi táblázatban kerül rögzítésre.',
      },
      timeline: {
        eyebrow: '04 · Idővonal',
        title: 'Megvalósítás: 12 hét.',
        lead: 'A projekt indulásától az élesítésig.',
      },
    },
    situation: {
      body_html: `
        <div class="context-split reveal">
          <div class="context-col">
            <div class="context-col__label">Ma</div>
            <h3 class="context-col__title">Szétszórt források</h3>
            <ul class="pain-list">
              <li>OT, gyűjtő e-mailek, banki kivonatok</li>
              <li>Bérszámfejtő CSV-k, üzemanyag-exportok</li>
              <li>Manuális Excel-allokációk</li>
              <li>Nincs egy hely, ahová minden üzletág bevétele és költsége dinamikusan beérkezne</li>
            </ul>
          </div>
          <div class="context-col context-col--accent">
            <div class="context-col__label">Cél</div>
            <h3 class="context-col__title">Központi, felhasználóbarát adatbázis</h3>
            <ul class="pain-list pain-list--checked">
              <li>Minden adat strukturáltan, egy helyen</li>
              <li>Könyvelés és controlling kettős céllal</li>
              <li>Üzletági nyereségesség és trendek áttekinthetően</li>
              <li>Adatvezérelt döntéshozás és tőkeallokáció</li>
            </ul>
          </div>
        </div>

        <div class="context-foundation reveal">
          <div class="context-foundation__label">Meglévő alap</div>
          <p class="context-foundation__body">A sofőri számlákra épülő <strong>HCC Bills</strong> rendszer és annak admin felülete kerül továbbfejlesztésre — új fülek és funkciók kerülnek bele, amelyek a cégszintű pénzügyi adatközpontot és kimutatásokat fedik le.</p>
        </div>
      `,
    },
    solutions: {
      modules_html: `
        <div class="module-item reveal">
          <div class="module-num">1.0</div>
          <div>
            <div class="module-header">
              <h3 class="module-title">HCC Bills bővítés — új fülek</h3>
              <span class="module-hours">1. fázis</span>
            </div>
            <p class="module-problem">A meglévő HCC Bills szoftver az alábbi új fülekkel bővül; ezek fedik le a cégszintű pénzügyi adatközpontot és a kimutatásokat.</p>
            <div class="solution-table">
              <div class="solution-subsection">
                <div class="solution-label">LDC<span class="solution-label-rule" aria-hidden="true"></span></div>
                <ul class="req-sublist"><li>Létező LDC dokumentumok</li></ul>
              </div>
              <div class="solution-subsection">
                <div class="solution-label">Költségszámlák<span class="solution-label-rule" aria-hidden="true"></span></div>
                <ul class="req-sublist"><li>Feldolgozott kiadási számlák — <strong>szerkeszthető</strong> (extra adatok, allokációk)</li></ul>
              </div>
              <div class="solution-subsection">
                <div class="solution-label">Bevételszámlák<span class="solution-label-rule" aria-hidden="true"></span></div>
                <ul class="req-sublist"><li>Feldolgozott bevételi számlák — <strong>szerkeszthető</strong> (extra adatok, allokációk)</li></ul>
              </div>
              <div class="solution-subsection">
                <div class="solution-label">Kimutatások<span class="solution-label-rule" aria-hidden="true"></span></div>
                <ul class="req-sublist"><li>Nyereségességszámítás (járatszinten a Flixnél, trendekkel), cash-flow, likviditásterv</li></ul>
              </div>
              <div class="solution-subsection solution-subsection--flush">
                <div class="solution-label">Eltéréslista<span class="solution-label-rule" aria-hidden="true"></span></div>
                <ul class="req-sublist"><li>Bankszámlakivonattól való eltérések listázása</li></ul>
              </div>
            </div>
          </div>
        </div>

        <div class="module-item reveal">
          <div class="module-num">1.1</div>
          <div>
            <div class="module-header">
              <h3 class="module-title">Számlafeldolgozás</h3>
            </div>
            <p class="module-problem">Egy dedikált gyűjtő e-mail cím fogadja a bejövő és kimenő számlákat. AI-alapú feldolgozás magas megbízhatósággal.</p>
            <ol class="module-steps">
              <li class="module-step"><span>Ha a levélben PDF van, az AI kinyeri a strukturált adatokat</span></li>
              <li class="module-step"><span>Ha csak link érkezik (pl. Számlázz.hu, Billingo), a rendszer letölti a PDF-et; utána ugyanaz a pipeline fut</span></li>
              <li class="module-step"><span>Ismeretlen vagy nem számla tartalom esetén jelzést kap az admin</span></li>
            </ol>
            <div class="module-note accent">Nagyon magas AI-feldolgozási arány — manuális rögzítés csak kivételes esetekben szükséges.</div>
          </div>
        </div>

        <div class="module-item reveal">
          <div class="module-num">1.2</div>
          <div>
            <div class="module-header">
              <h3 class="module-title">Kiadások</h3>
            </div>
            <div class="solution-table">
              <div class="solution-subsection">
                <div class="solution-label">LDC<span class="solution-label-rule" aria-hidden="true"></span></div>
                <ul class="req-sublist"><li>Jelenlegi szoftver (sofőrfeltöltések)</li></ul>
              </div>
              <div class="solution-subsection">
                <div class="solution-label">Üzemanyag<span class="solution-label-rule" aria-hidden="true"></span></div>
                <ul class="req-sublist"><li>Imre kimutatása alapján. Rendszám alapú allokáció: ha egy busz több üzletágban dolgozik, soronkénti jelöléssel</li></ul>
              </div>
              <div class="solution-subsection">
                <div class="solution-label">Szállásdíjak<span class="solution-label-rule" aria-hidden="true"></span></div>
                <ul class="req-sublist"><li>Szerződéses (pl. Flix) — OT melletti időszakban exportálható CSV</li></ul>
              </div>
              <div class="solution-subsection">
                <div class="solution-label">Bérköltség<span class="solution-label-rule" aria-hidden="true"></span></div>
                <ul class="req-sublist"><li>Bérszámfejtőtől érkező CSV, havonta betöltve. Járulékokat üzletáganként allokálni kell.</li></ul>
              </div>
              <div class="solution-subsection">
                <div class="solution-label">Szervíz<span class="solution-label-rule" aria-hidden="true"></span></div>
                <ul class="req-sublist"><li>E-mailes számlacsatorna · részletek TBD</li></ul>
              </div>
              <div class="solution-subsection">
                <div class="solution-label">Egyéb költségek<span class="solution-label-rule" aria-hidden="true"></span></div>
                <ul class="req-sublist"><li>E-mailes számlacsatorna</li></ul>
              </div>
              <div class="solution-subsection">
                <div class="solution-label">Beruházás<span class="solution-label-rule" aria-hidden="true"></span></div>
                <ul class="req-sublist"><li>Manuális rögzítés</li></ul>
              </div>
              <div class="solution-subsection solution-subsection--flush">
                <div class="solution-label">Adó<span class="solution-label-rule" aria-hidden="true"></span></div>
                <ul class="req-sublist"><li>Manuális bevitel — havonta ill. negyedévente. Ország, mérték, visszaigényelhetőség jelöléssel</li></ul>
              </div>
            </div>
          </div>
        </div>

        <div class="module-item reveal">
          <div class="module-num">1.3</div>
          <div>
            <div class="module-header">
              <h3 class="module-title">Bevételek</h3>
            </div>
            <div class="solution-table">
              <div class="solution-subsection">
                <div class="solution-label">Kimenő számlák · 98%<span class="solution-label-rule" aria-hidden="true"></span></div>
                <ul class="req-sublist"><li>OT-ban kiállítva; gyűjtő e-mailen keresztül beérkezik a rendszerbe</li></ul>
              </div>
              <div class="solution-subsection solution-subsection--flush">
                <div class="solution-label">Kimenő számlák · 2%<span class="solution-label-rule" aria-hidden="true"></span></div>
                <ul class="req-sublist"><li>Számlázz.hu (speciális esetek, pl. buszértékesítés) — gyűjtő e-mail feldolgozza</li></ul>
              </div>
            </div>
          </div>
        </div>

        <div class="module-item reveal">
          <div class="module-num">1.4</div>
          <div>
            <div class="module-header">
              <h3 class="module-title">Keresztellenőrzések</h3>
            </div>
            <div class="solution-table">
              <div class="solution-subsection">
                <div class="solution-label">Bank vs. tételek<span class="solution-label-rule" aria-hidden="true"></span></div>
                <ul class="req-sublist">
                  <li>3–4 bankszámla CSV/XLS havi import — eltéréslistát generál</li>
                  <li>Bankban van, számla nincs · számla van, bankban még nincs · időbeli elcsúszás</li>
                </ul>
              </div>
              <div class="solution-subsection solution-subsection--flush">
                <div class="solution-label">OT bevétel CSV · heti<span class="solution-label-rule" aria-hidden="true"></span></div>
                <ul class="req-sublist"><li>Elfelejtett gyűjtő e-mailre továbbítás kiszűrésére</li></ul>
              </div>
            </div>
          </div>
        </div>

        <div class="module-item reveal">
          <div class="module-num">1.5</div>
          <div>
            <div class="module-header">
              <h3 class="module-title">Adatmodell és admin felület</h3>
            </div>
            <p class="module-problem">Strukturált adatbázis egységes sémával és hatékony back-office munkafolyamat.</p>
            <ol class="module-steps">
              <li class="module-step"><span>Egységes séma: <strong>üzletág, partner, költség-/bevételkategória, nettó/ÁFA/bruttó, deviza, időszak-allokáció</strong> (pl. biztosítás vagy adó több hónapra)</span></li>
              <li class="module-step"><span>Adó tételek külön mezőkkel: ország, mérték, visszaigényelhetőség (első körben manuális jelölés)</span></li>
              <li class="module-step"><span><strong>MNB árfolyam</strong> — napi középárfolyam automatikus letöltése, rekordhoz kötve</span></li>
              <li class="module-step"><span>Felhasználóbarát webes felület és <strong>Google Sheet szinkron</strong> a hatékony back-office munkához</span></li>
            </ol>
          </div>
        </div>

        <div class="module-item reveal">
          <div class="module-num">2.1</div>
          <div>
            <div class="module-header">
              <h3 class="module-title">Kimutatások és döntéstámogatás</h3>
              <span class="module-hours">2. fázis</span>
            </div>
            <p class="module-problem">A 2. fázis az 1. fázisban felépített adatbázisra épül. Pontos scope és allokációs logikák később kerülnek kialakításra.</p>
            <ol class="module-steps">
              <li class="module-step"><span><strong>Üzletági nyereségességi nézetek</strong> — melyik üzletág a legjövedelmezőbb</span></li>
              <li class="module-step"><span><strong>FlixBus járatszintű és YoY trend</strong> elemzések</span></li>
              <li class="module-step"><span><strong>Cash-flow és likviditásterv</strong> kimutatások</span></li>
              <li class="module-step"><span><strong>Riportmotor</strong> — alap riportok gombnyomásra; új ötletek prompttal, külön fejlesztés nélkül</span></li>
            </ol>
          </div>
        </div>
      `,
    },
    solutions_modules: {
      future_ai: {
        label: 'Jövőbeni potenciál · nem része a jelen ajánlatnak',
        tags_html: `<div class="future-ai-grid">
          <div class="future-ai-row"><span class="future-ai-name">Intelligent insight / kilengésfigyelés</span><span class="future-ai-desc">Adatok és kilengéseik figyelése, proaktív elemzése</span></div>
          <div class="future-ai-row"><span class="future-ai-name">Előrejelzés</span><span class="future-ai-desc">Előrejelzések historikus adatok alapján</span></div>
          <div class="future-ai-row"><span class="future-ai-name">Költségjóváhagyás workflow</span><span class="future-ai-desc">Felmerülés előtti kontroll</span></div>
          <div class="future-ai-row"><span class="future-ai-name">NAV OSzR API összekötés</span><span class="future-ai-desc">Automatikus NAV egyeztetés API-n keresztül</span></div>
          <div class="future-ai-row"><span class="future-ai-name">Utalási csomag → online bank</span><span class="future-ai-desc">Csomag összekészítése, betöltése az online bankba</span></div>
          <div class="future-ai-row"><span class="future-ai-name">GPS-alapú járat-allokáció</span><span class="future-ai-desc">Sofisztikált allokáció következő szinten</span></div>
        </div>`,
      },
    },
    pricing: {
      table_html: `
        <table class="pricing-table">
          <thead>
            <tr>
              <th></th>
              <th>Fejlesztési díj</th>
              <th>Havi üzemeltetés</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="td-name">1. fázis · Adatközpont és érkeztetés</td>
              <td class="td-dash">11 500 EUR (nettó)</td>
              <td class="td-dash">550 EUR (nettó)</td>
            </tr>
          </tbody>
          <tfoot>
            <tr class="pricing-details-row">
              <td>Részletek</td>
              <td>50% a specifikáció elfogadásakor,<br />50% a projekt teljes átadásakor</td>
              <td>A projekt átadása után,<br />beleértve havi 4 óra fejlesztési támogatást</td>
            </tr>
          </tfoot>
        </table>
        
      `,
    },
    gantt: {
      week_prefix: 'W',
      rows: [
        {
          label: 'Kick-off',
          bars: [{ bar: 'Indítás', start: 0, end: 0, type: 'active' }],
        },
        {
          label: 'Fejlesztés',
          bars: [{ bar: 'HCC Bills bővítés · pipeline · adatmodell', start: 1, end: 9, type: 'active' }],
        },
        {
          label: 'Tesztelés',
          bars: [{ bar: 'Iteratív tesztkörök valós adatokon', start: 7, end: 9, type: 'crit' }],
        },
        {
          label: 'Élesítés',
          bars: [{ bar: 'Havi zárási workflow + betanítás', start: 10, end: 11, type: 'crit' }],
        },
      ],
    },
    footer: {
      contact_block_html:
        '<strong><a href="https://49x.ai" target="_blank">49x.ai</a></strong><br />\n      <strong><a href="mailto:istvan@49x.ai">istvan@49x.ai</a></strong><br />\n      <strong><a href="tel:+36300103918">+36 30 010 3918</a></strong>',
      meta_block_html:
        '<strong>Készült a HCC számára</strong><br />\n      2026. június 3. · Bizalmas<br />\n      Érvényesség: 21 nap',
    },
  },
  /** Stub: expand with full keys over time; until then merged with `hu` for copy + document title. */
  en: {
    lang: 'en',
    meta: {
      title: '49x · Proposal · HCC',
    },
  },
};
