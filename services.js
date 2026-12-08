/* Malapascua Diving Adventures — service catalogue + service pop-up.
   Edit prices, inclusions and wording HERE; the homepage pop-up and booking.html both read from this file. */
(function () {
  var WISE = 'https://wise.com/pay/me/maryjoydelacernap';
  var WA = 'https://wa.me/639916436458';
  var peso = function (n) { return '₱' + n.toLocaleString('en-US'); };

  var INC = ['Equipment', 'Dive guide', 'Fuel surcharge', 'Light lunch', 'Coffee', 'Marine fee', 'Environmental fee'];
  var INC_PADI = ['Equipment', 'Dive guide', 'Fuel surcharge', 'Breakfast', 'Big lunch', 'Coffee', 'Marine fee', 'Environmental fee'];
  var EXC = ['Dive computer'];
  var RESERVE_NOTE = '₱500 reservation fee is deducted from your total, but it is non-refundable if you cancel.';
  var THRESHER_RULE = 'Thresher shark dives are open to Advanced-certified divers. Open Water divers need a private guide (+₱1,500) or must do a deep dive the day before the thresher dive (₱3,000).';
  var ADD_PADI = 'You can add more dives after you reserve. We will contact you to confirm. Extra dives are ₱2,250 each, with a 10% discount when you do more than 10 dives. You can also write how many dives you want in the message note on the booking page.';
  var ADD_SSI = 'You can add more dives after you reserve. We will contact you to confirm. You can also write how many dives you want in the message note on the booking page.';

  var SITE = {
    gato: { name: 'Gato Island', facts: '8–22 m · All certification levels',
      see: 'Swim through the famous Gato Island tunnel in a protected marine reserve. Expect soft corals, white-tip reef sharks, sea snakes and plenty of macro life such as nudibranchs.' },
    thresher: { name: 'Thresher Shark (Kimud Shoal)', facts: '15–30 m · Early-morning departure around 5:30 AM',
      see: 'Descend at dawn to watch pelagic thresher sharks at their cleaning station. Occasional manta ray sightings. Calm, quiet drift and slow, controlled buoyancy make the best encounters.' },
    island: { name: 'Around the Island', facts: 'Depths vary by site · Sites chosen by conditions and your level',
      see: 'Mix of Malapascua’s reefs such as Lighthouse Reef (mandarin fish), Chocolate Island (frogfish, pipefish, seahorses, nudibranchs) and, for Advanced divers, the Doña Marilyn wreck.' },
    night: { name: 'Sunset / Night Dive', facts: '5–12 m · Shallow and relaxed',
      see: 'A dusk dive at Lighthouse Reef, famous for the mandarin fish mating display, plus colourful macro creatures coming out after dark.' },
    repeat: { name: 'Back to a previous dive site', facts: 'Your choice',
      see: 'Love a site? Go back to it. Tell us which one in the booking message.' }
  };

  function dive(title, price, sites, extra) {
    var thr = sites.indexOf('thresher') > -1;
    return { kind: 'dive', title: title, price: price, sites: sites, thresher: thr, add: extra, reserve: 500, inc: title.indexOf('PADI') === 0 ? INC_PADI : INC };
  }

  var S = {
    'padi-gato': dive('PADI · 3 Dives Gato Island', 6750, ['gato'], ADD_PADI),
    'padi-thresher': dive('PADI · 3 Dives Thresher Shark', 6750, ['thresher'], ADD_PADI),
    'padi-island': dive('PADI · 3 Dives Around the Island', 6750, ['island'], ADD_PADI),
    'ssi3-gato': dive('SSI · 3 Dives Gato Island', 6000, ['gato'], ADD_SSI),
    'ssi3-thresher': dive('SSI · 3 Dives Thresher Shark', 6000, ['thresher'], ADD_SSI),
    'ssi3-island': dive('SSI · 3 Dives Around the Island', 6000, ['island'], ADD_SSI),
    'ssi6-a': dive('SSI · 6 Dives: 3 Gato Island + 3 Thresher Shark', 11300, ['gato', 'thresher'], ADD_SSI),
    'ssi6-b': dive('SSI · 6 Dives: 3 Thresher Shark + 3 Around the Island', 11300, ['thresher', 'island'], ADD_SSI),
    'ssi6-c': dive('SSI · 6 Dives: Gato Island + Sunset/Night Dive', 11300, ['gato', 'night'], ADD_SSI),
    'ssi10': dive('SSI · 10 Dives: Gato, Thresher Shark, Around the Island, Sunset/Night or Repeat Sites', 17500, ['gato', 'thresher', 'island', 'night', 'repeat'], ADD_SSI),
    'course': { kind: 'course', brand: 'SSI', title: 'SSI Dive Course / Certification', price: null, reserve: 500,
      courses: [
        ['Try Scuba (intro experience)', 3000], ['Scuba Refresher', 3000], ['Perfect Buoyancy Course', 3000],
        ['Open Water Diver (3–4 days)', 16999], ['Advanced Adventurer (2–3 days)', 14999], ['Rescue Diver Course', 30000]
      ] },
    'padi-course': { kind: 'course', brand: 'PADI', title: 'PADI Dive Course / Certification', price: null, reserve: 500,
      courses: [
        ['Discover Scuba Diving', 3400], ['Re Activate (scuba refresher)', 3000], ['Open Water Diver (OWD)', 21000],
        ['Advanced Open Water (AOW)', 18500], ['Emergency First Response Course (EFR)', 8000], ['Rescue Diver Course', 22500],
        ['Enriched Air Nitrox Diver', 10000], ['Shark Awareness', 10000], ['Deep', 10000], ['Divemaster (DMT)', 59900],
        ['Instructor Development Course (IDC)', null]
      ] },
    'snorkel': { kind: 'tour', title: 'Snorkeling Tour in Malapascua', price: 1500, per: 'private tour, max 2 people · ₱500 for each extra person',
      base: 1500, baseMax: 2, extra: 500, reserve: 500 },
    'hopping': { kind: 'tour', title: 'Kalanggaman Island Hopping Tour', price: 2500, per: 'per person', perPax: true, reserve: 500 },
    'transfer-boat6': { kind: 'transfer', title: 'Private Boat Transfer (up to 6 people)', price: 2500, per: 'per boat · max 6 people', reserve: 'full' },
    'transfer-boat10': { kind: 'transfer', title: 'Private Boat Transfer (up to 10 people)', price: 3500, per: 'per boat · max 10 people', reserve: 'full' },
    'transfer-car': { kind: 'transfer', title: 'Private Car · Cebu City ⇄ Maya', price: 4000, per: 'per car · max 3 people · one way', reserve: 'full' },
    'transfer-van': { kind: 'transfer', title: 'Private Van · Cebu City ⇄ Maya', price: 5000, per: 'per van · max 10 people · one way', reserve: 'full' },
    'freycious': { kind: 'beauty', title: 'Freycious Care · Beauty & Wellness', price: null, reserve: 500,
      services: ['Nails', 'Massage', 'Hair', 'Lashes', 'Make up'] }
  };

  /* ---------- Pop-up content ---------- */
  var list = function (a) { return '<ul class="sd-list">' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; };
  var cta = function (key) { return '<a class="sd-btn" href="booking.html?s=' + key + '">Book this</a>'; };
  var back = function (to) { return '<button type="button" class="sd-back" data-go="' + to + '">← Back</button>'; };
  var choice = function (label, sub, go, key) {
    var attr = key ? 'data-book="' + key + '"' : 'data-go="' + go + '"';
    return '<button type="button" class="sd-choice" ' + attr + '><strong>' + label + '</strong><span>' + sub + '</span></button>';
  };

  function diveDetail(key, backTo) {
    var s = S[key], h = '';
    h += back(backTo) + '<h2 id="sdTitle">' + s.title + '</h2>';
    h += '<p class="sd-price">' + peso(s.price) + ' <small>per diver</small></p>';
    s.sites.forEach(function (k) {
      h += '<div class="sd-site"><h3>' + SITE[k].name + '</h3><p class="sd-meta">' + SITE[k].facts + '</p><p>' + SITE[k].see + '</p></div>';
    });
    h += '<h3>Included</h3>' + list(s.inc) + '<h3>Not included</h3>' + list(EXC);
    if (s.thresher) h += '<p class="sd-note sd-warn"><strong>Thresher shark dive requirement:</strong> ' + THRESHER_RULE + '</p>';
    h += '<p class="sd-note">' + s.add + '</p>';
    h += '<p class="sd-note">' + RESERVE_NOTE + '</p>' + cta(key);
    return h;
  }

  var VIEWS = {
    padi: function () {
      return '<h2 id="sdTitle">PADI Scuba Diving</h2><p class="sd-lead">3-dive packages, ' + peso(6750) + ' per diver. Choose where to dive.</p>' +
        choice('3 Dives · Gato Island', peso(6750) + ' · tunnel, white-tip sharks, sea snakes', 0, 'padi-gato') +
        choice('3 Dives · Thresher Shark', peso(6750) + ' · Advanced certified (see requirement)', 0, 'padi-thresher') +
        choice('3 Dives · Around the Island', peso(6750) + ' · reefs, macro, mandarin fish', 0, 'padi-island') +
        '<h3>Included</h3>' + list(INC_PADI) + '<h3>Not included</h3>' + list(EXC) +
        '<p class="sd-note sd-warn"><strong>Thresher shark dive requirement:</strong> ' + THRESHER_RULE + '</p><p class="sd-note">' + ADD_PADI + '</p>';
    },
    ssi: function () {
      return '<h2 id="sdTitle">SSI Scuba Diving</h2><p class="sd-lead">Choose a package.</p>' +
        choice('3 Dives Package', peso(6000) + ' per diver', 'ssi3') +
        choice('6 Dives Package', peso(11300) + ' per diver', 'ssi6') +
        choice('10 Dives Package', peso(17500) + ' per diver', 0, 'ssi10') +
        '<h3>Included</h3>' + list(INC) + '<h3>Not included</h3>' + list(EXC);
    },
    ssi3: function () {
      return back('ssi') + '<h2 id="sdTitle">SSI · 3 Dives Package · ' + peso(6000) + '</h2><p class="sd-lead">Where do you want to dive?</p>' +
        choice('3 Dives · Gato Island', 'Tunnel, white-tip sharks, sea snakes', 0, 'ssi3-gato') +
        choice('3 Dives · Thresher Shark', 'Advanced certified (see requirement)', 0, 'ssi3-thresher') +
        choice('3 Dives · Around the Island', 'Reefs, macro, mandarin fish', 0, 'ssi3-island');
    },
    ssi6: function () {
      return back('ssi') + '<h2 id="sdTitle">SSI · 6 Dives Package · ' + peso(11300) + '</h2><p class="sd-lead">Pick a combination.</p>' +
        choice('3 Gato Island + 3 Thresher Shark', 'Advanced certified for the thresher dives', 0, 'ssi6-a') +
        choice('3 Thresher Shark + 3 Around the Island', 'Advanced certified for the thresher dives', 0, 'ssi6-b') +
        choice('Gato Island + Sunset/Night Dive', 'Open Water friendly', 0, 'ssi6-c');
    },
    course: null,
    snorkel: function () {
      return '<h2 id="sdTitle">Snorkeling Tours in Malapascua</h2><p class="sd-price">' + peso(1500) + ' <small>private tour, max 2 people · ₱500 for each extra person</small></p>' +
        '<p>Explore Malapascua’s stunning shallow reefs without a scuba tank. Visit Dakit-dakit, Baby Sharks Point, Shipwreck Reef (a WWII Japanese landing craft in 3–5 m), Coral Garden, and North Beach. See baby blacktip reef sharks, sea turtles, and vibrant coral — ideal for families, non-divers, and first-timers wanting to experience Malapascua’s underwater world.</p>' +
        list(['✅ 5 snorkeling sites', '✅ Life jacket provided', '❌ Mask &amp; fins not included (rent for ₱300)', '❌ Marine fee not included (₱50 or ₱100)']) +
        '<p class="sd-note">' + RESERVE_NOTE + '</p>' + cta('snorkel');
    },
    hopping: function () {
      return '<h2 id="sdTitle">Island Hopping · Kalanggaman Island</h2><p class="sd-price">' + peso(2500) + ' <small>per person</small></p>' +
        '<p>Kalanggaman Island — one of the most beautiful sandbars in the Philippines. Snorkel between stops, explore Gato Island, and enjoy a full day of tropical island adventure.</p>' +
        list(['✅ Entrance fee', '✅ Life jacket provided', '❌ Mask &amp; fins not included (rent for ₱300)', '❌ Marine fee not included (₱50 or ₱100)']) +
        '<p class="sd-note">' + RESERVE_NOTE + '</p>' + cta('hopping');
    },
    transfer: function () {
      return '<h2 id="sdTitle">Private Transfers</h2><p class="sd-lead">Pick your ride. The full amount is paid when you reserve.</p>' +
        '<h3>Boat</h3>' + choice('Private boat · up to 6 people', peso(2500), 0, 'transfer-boat6') + choice('Private boat · up to 10 people', peso(3500), 0, 'transfer-boat10') +
        '<h3>Cebu City ⇄ Maya (one way)</h3>' + choice('Car · up to 3 people', peso(4000), 0, 'transfer-car') + choice('Van · up to 10 people', peso(5000), 0, 'transfer-van') +
        '<p class="sd-note">Moalboal transfers are available on inquiry. <a href="' + WA + '" rel="noopener noreferrer">Message us on WhatsApp</a>.</p>' +
        '<p class="sd-note sd-warn">The listed amount is collected right away to reserve the booking. Cancel at least 72 hours before and you are refunded. Cancellations less than 72 hours before the booking are not refunded.</p>';
    },
    freycious: function () {
      return '<h2 id="sdTitle">Freycious Care</h2><p class="sd-lead">Beauty &amp; Wellness Center · Experience the magic. Reveal the glow!</p>' +
        list(['✅ Nails', '✅ Massage', '✅ Hair', '✅ Lashes', '✅ Make up']) +
        '<img class="sd-hero" src="freycious-care.jpg" alt="Freycious Care Beauty and Wellness Center Malapascua: massage, hair and nails" loading="lazy" width="476" height="730">' +
        '<p>Freycious Care is a Beauty &amp; Wellness Center on Malapascua Island, so you can fit a treatment in between dives and tours. Choose from massage, hair, nails, lashes and make up, then pick your service and time when you book.</p>' +
        '<div id="fcPrices"></div>' +
        '<p class="sd-note">' + RESERVE_NOTE + '</p>' + cta('freycious');
    }
  };

  /* ---------- Modal wiring (runs only where #svcModal exists) ---------- */
  function init() {
    var modal = document.getElementById('svcModal'); if (!modal) return;
    var body = document.getElementById('sdBody'), closeBtn = modal.querySelector('.sd-close'), last;
    function show(name) {
      body.innerHTML = VIEWS[name](); modal.querySelector('.sd-box').scrollTop = 0;
      var fc = document.getElementById('fcPrices'), src = document.getElementById('fcPriceSource');
      if (fc && src) fc.innerHTML = src.innerHTML;
    }
    function open(name) {
      if (S[name] && S[name].kind === 'course') { location.href = 'booking.html?s=' + name; return; }
      last = document.activeElement; show(name); modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden'; closeBtn.focus();
    }
    function close() { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; if (last) last.focus(); }
    // Dive-detail views are built on demand
    ['padi-gato', 'padi-thresher', 'padi-island', 'ssi3-gato', 'ssi3-thresher', 'ssi3-island', 'ssi6-a', 'ssi6-b', 'ssi6-c', 'ssi10'].forEach(function (k) {
      var from = k.indexOf('padi') === 0 ? 'padi' : k === 'ssi10' ? 'ssi' : k.indexOf('ssi3') === 0 ? 'ssi3' : 'ssi6';
      VIEWS['d:' + k] = function () { return diveDetail(k, from); };
    });
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-service],[data-go],[data-book]');
      if (t && t.hasAttribute('data-service')) { e.preventDefault(); open(t.getAttribute('data-service')); return; }
      if (!modal.classList.contains('open')) return;
      if (e.target === modal || e.target.closest('.sd-close')) { close(); return; }
      if (t && t.hasAttribute('data-go')) show(t.getAttribute('data-go'));
      if (t && t.hasAttribute('data-book')) {
        var k = t.getAttribute('data-book');
        if (S[k].kind === 'dive') show('d:' + k); else location.href = 'booking.html?s=' + k;
      }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });
    // Whole service card is clickable
    document.querySelectorAll('.service-card[data-card]').forEach(function (c) {
      c.addEventListener('click', function (e) { if (e.target.closest('a,button')) return; open(c.getAttribute('data-card')); });
    });
  }

  window.MDA = { S: S, SITE: SITE, WISE: WISE, WA: WA, peso: peso, THRESHER_RULE: THRESHER_RULE, RESERVE_NOTE: RESERVE_NOTE, INC: INC, EXC: EXC };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
