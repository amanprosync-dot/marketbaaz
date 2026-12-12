/* =====================================================================
   MARKETBAAZ LANDING PAGE — SCRIPT
   Sections: CONFIG · DATA · TRACKING · UI MODULES · INIT
   ===================================================================== */
(function(){
  'use strict';
  document.body.classList.remove('no-js');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------
     CONFIG
     --------------------------------------------------------------- */
  var SITE = 'https://marketbaaz.com';
  var SIGNUP = SITE + '/sign-up';
  var IMG = function(path, w){ return SITE + '/_next/image?url=' + encodeURIComponent(path) + '&w=' + (w || 1200) + '&q=75'; };

  /* Pricing — from marketbaaz.com/pricing (all amounts INR incl. GST).
     Half-yearly figures and checkout URLs are verified.
     VERIFY: monthly prices assume the struck-through list price is the
     monthly-billing price (consistent with the 15/17/18% savings shown).
     VERIFY: the monthly checkout URL parameter (interval) before launch. */
  var PLANS = [
    { id:'starter', name:'Starter', for:'For founders validating one Amazon idea.',
      half:{ mo:849, total:5094, save:15 }, month:{ mo:999 },
      inc:[ ['Sales Decoder',''],['Product research & sales estimates',''],['Brand Machine runs · Easy mode',''],['AI brand identity + ZIP download',''],['Chrome extension',''],['90-day launch plan',''],['AI support assistant',''] ] },
    { id:'pro', name:'Pro', featured:true, for:'For serious sellers planning multiple product angles.',
      half:{ mo:2499, total:14994, save:17 }, month:{ mo:2999 },
      lead:'Everything in Starter, plus:',
      inc:[ ['Sales Decoder','2×'],['Keyword research',''],['Brand, category & seller insights',''],['Brand Machine runs','2×'],['Advanced & Artist modes',''],['Launch landing page builder',''],['Supplier finding, manufacturer contacts & shortlists',''],['More AI support',''] ] },
    { id:'scale', name:'Scale', for:'For operators, teams and private-label service providers.',
      half:{ mo:4099, total:24594, save:18 }, month:{ mo:4999 },
      lead:'Everything in Pro, plus:',
      inc:[ ['Sales Decoder','3×'],['Keyword research','2×'],['Brand Machine runs','5×'],['Unlimited name availability screening',''],['Unlimited AI support',''] ] }
  ];
  var checkoutUrl = function(planId, bill){
    return bill === 'half'
      ? SIGNUP + '?plan=' + planId + '&interval=months_6'
      : SIGNUP + '?plan=' + planId; /* VERIFY monthly interval value, e.g. &interval=months_1 */
  };

  /* ---------------------------------------------------------------
     DATA — Before/After, Demo tabs, Decoder reports, Kit, Audience, FAQ
     --------------------------------------------------------------- */
  var BA = [
    ['Manual product research','Centralised product intelligence'],
    ['Multiple spreadsheets','Estimated sales and revenue insights'],
    ['Unclear demand estimates','Estimates with a confidence level'],
    ['Limited competitor understanding','Competitor and keyword analysis'],
    ['Scattered research tools','Product opportunity scoring in one place'],
    ['Unstructured launch planning','AI brand creation + a structured 90-day plan']
  ];

  /* VIDEO / GIF for a demo tab: add a "media" line to that tab below. Examples:
       media:'videos/product.mp4'                  silent clip that autoplays and loops (like a GIF)
       media:'videos/product.gif'                  GIF
       media:'videos/product.mp4', vsl:true        VSL with sound: visitor presses play
       media:'https://youtu.be/VIDEO_ID'           YouTube (a Vimeo link works too)
     A tab with no "media" line keeps showing its screenshot. */
  var DEMO = [
    { key:'product', label:'Product Research', plan:['all','All plans'],
      title:'Spot demand on the page you\'re already on',
      exp:'Search Amazon as usual. MarketBaaz summarises the whole results page — totals, averages, filters and Top Picks — and shows estimated monthly sales, revenue, rank and seller for each product. Export your shortlist to CSV.',
      benefit:'Shortlist products on evidence instead of gut feel.',
      img:'/marketing/extension-summary.webp', cap:'Page summary, above the results', cta:'Start Your Product Research' },
    { key:'keyword', label:'Keyword Research', plan:['pro','From Pro'],
      title:'Find the words buyers actually search',
      exp:'See search volumes, trends and ranking difficulty without leaving the tab. It opens on the keyword of your current search, so research flows from what you\'re looking at.',
      benefit:'Target terms with real search demand and realistic difficulty.',
      img:'/marketing/extension-keywords.webp', cap:'Keyword research', cta:'Explore Keyword Research' },
    { key:'decoder', label:'Sales Decoder', plan:['all','All plans'],
      title:'One ASIN in, ten graded reports out',
      exp:'Paste any ASIN for a score out of 100 and reports on profit after fees, listing quality, keywords, reviews, competitor gaps, ad safety, FBA vs FBM, inventory risk, private-label fit and an action plan.',
      benefit:'Pressure-test a product before you spend on inventory.',
      img:'/marketing/app-decoder.webp', cap:'Sales Decoder report (example product)', cta:'Decode Your First ASIN' },
    { key:'brands', label:'Brand Insights', plan:['pro','From Pro'],
      title:'See which brands own the category',
      exp:'Browse brands with their category, estimated revenue, units, price and rating — and see how concentrated a niche really is before you enter it.',
      benefit:'Know whether a niche is open or dominated by a few names.',
      img:'/marketing/app-brands.webp', cap:'Brand database', cta:'Explore Brand Insights' },
    { key:'sellers', label:'Seller Insights', plan:['pro','From Pro'], mock:'sellers',
      title:'Understand who is selling — and how',
      exp:'Look at the sellers behind a product or niche: how they fulfil, how many products they carry and how they compete on price.',
      benefit:'Judge whether you can realistically compete on a listing.',
      cta:'Explore Seller Insights' },
    { key:'category', label:'Category Insights', plan:['pro','From Pro'], mock:'category',
      title:'Read the whole category, not one listing',
      exp:'Category-level view of estimated demand, price bands and competition, so you can compare niches side by side.',
      benefit:'Choose a category on market structure, not on one hit product.',
      cta:'Explore Category Insights' },
    { key:'machine', label:'Brand Machine', plan:['all','All plans'],
      title:'Turn a product into a launch-ready brand',
      exp:'Generate a brand name, story, positioning and logo, then listing copy, pricing and a PPC starter plan — bundled with the rest of the kit in one ZIP. Landing page and supplier outreach are included from Pro.',
      benefit:'Skip weeks of briefing designers and copywriters for a first draft.',
      img:'/marketing/app-kit.webp', cap:'Brand Machine', cta:'Build Your Brand Kit' },
    { key:'chrome', label:'Chrome Extension', plan:['all','Free to install'],
      title:'Product intelligence under every Amazon result',
      exp:'Monthly sales, revenue, rank, seller, fulfilment and an opportunity score appear right under each result. Free to install — a MarketBaaz account unlocks the figures.',
      benefit:'Research without switching tabs or copying data by hand.',
      img:'/marketing/extension-card.webp', cap:'Under every result', cta:'Add to Chrome', chrome:true }
  ];

  var REPORTS = [
    ['Profit after fees','What could be left per unit once Amazon fees and costs are counted.',68],
    ['Listing quality','How strong the current listing is — and where a better one could win.',74],
    ['Keywords','The search terms that matter for this product.',81],
    ['Review signals','What buyers praise and complain about — product-improvement clues.',62],
    ['Competitor gaps','Where existing sellers leave room for a better offer.',70],
    ['Advertising considerations','Ad-safety signals to weigh before spending on PPC.',58],
    ['FBA or FBM suitability','Which fulfilment route fits the product.',77],
    ['Inventory risk','How much stock risk the product carries.',55],
    ['Private-label suitability','Whether it suits building your own brand.',73],
    ['Action plan','Concrete next steps, plus a day-by-day plan for the week.',85]
  ];

  var KIT = [
    ['Brand name','all'],['Logo','all'],['Brand positioning','all'],['Brand story','all'],
    ['Listing content','all'],['Pricing strategy','all'],['PPC starter plan','all'],
    ['Supplier shortlist & outreach','pro'],['Launch landing page','pro'],['Downloadable ZIP','all']
  ];

  var AUD = [
    ['First-time Amazon sellers','"I don\'t know what to sell, and I can\'t afford to get it wrong."','Start with estimated demand under real search results, decode a shortlist, and follow the 90-day plan so you know what to do next.','Chrome Extension · Sales Decoder · Personal Mastery','M12 2l3 7h7l-5.5 4.5 2 7L12 16l-6.5 4.5 2-7L2 9h7z'],
    ['Existing Amazon sellers','"I need my next product to work — and faster research."','Validate new angles with the Decoder, read keyword and competitor data, and spin up brand kits for new lines.','Sales Decoder · Keywords · Insights','M3 3v18h18M7 15l4-4 3 3 5-6'],
    ['Private-label entrepreneurs','"I want my own brand, not another me-too listing."','Use the private-label opportunity score and fit report, find competitor gaps, then build the brand in the Brand Machine.','Opportunity score · Brand Machine · Suppliers','M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'],
    ['Resellers','"Which products can I resell with healthy margins?"','Check the reseller opportunity score, profit after fees and FBA/FBM suitability before you buy stock.','Reseller score · Profit after fees','M3 7h18l-2 13H5zM8 7V5a4 4 0 0 1 8 0v2'],
    ['D2C brands','"We sell on our site — is Amazon worth it for us?"','Read category demand, brand concentration and keyword volumes across 24 marketplaces before committing.','Category & brand insights · 24 marketplaces','M3 9l9-6 9 6v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z'],
    ['E-commerce agencies','"We research for many clients and need it repeatable."','Run more Decoder reports and Brand Machine builds on Scale, with unlimited name screening and AI support.','Scale plan · Brand Machine 5×','M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M23 21v-2a4 4 0 0 0-3-3.87']
  ];

  var FAQ = [
    ['What is MarketBaaz?','<p>MarketBaaz is an Amazon research and launch platform by Prosync Infotech Private Limited. It combines a Chrome extension for product and keyword research, the Sales Decoder for single-ASIN analysis, market insights, the AI Brand Machine and a 90-day launch plan in one workspace.</p>'],
    ['How does MarketBaaz help Amazon sellers?','<p>It helps you decide with data instead of assumptions: estimate demand and revenue, check competition and keywords, analyse a product in depth before buying stock, and then build brand assets and follow a structured launch plan.</p>'],
    ['Is MarketBaaz suitable for beginners?','<p>Yes. The extension needs no configuration, the Sales Decoder explains each report in plain terms with an action plan, and Personal Mastery gives you daily tasks for 90 days. Starter is designed for founders validating one idea.</p>'],
    ['Do I need an Amazon seller account?','<p>No. You can research products without an Amazon seller account. You do need a MarketBaaz account to see the figures.</p>'],
    ['Which Amazon marketplaces are supported?','<p>All 24: US, Canada, Mexico, Brazil, UK, Germany, France, Italy, Spain, Netherlands, Sweden, Poland, Belgium, Ireland, Austria, Turkey, UAE, Saudi Arabia, Egypt, South Africa, Japan, India, Singapore and Australia. English pages are read most reliably; other languages are best-effort.</p>'],
    ['How accurate are the sales estimates?','<p>They are estimates, not Amazon\'s actual sales data. MarketBaaz combines on-page signals — the "bought in past month" badge, Best Sellers Rank, price and reviews — with a category sales model. Each figure shows a confidence level, and where data is thin it says "not enough data yet" rather than inventing a number.</p><p>Use estimates to compare and shortlist products, not as a forecast of your own sales.</p>'],
    ['Can I use MarketBaaz for private-label research?','<p>Yes. MarketBaaz has a separate private-label opportunity score, and the Sales Decoder includes a private-label suitability report alongside competitor gaps and review signals.</p>'],
    ['Does MarketBaaz help with supplier discovery?','<p>Yes, from the Pro plan: supplier finding, manufacturer contacts and supplier shortlists. The Brand Machine also prepares supplier outreach scripts on Pro and above.</p>'],
    ['What is the Sales Decoder?','<p>Enter one ASIN and the Sales Decoder returns a score out of 100 and ten graded reports: profit after fees, listing quality, keywords, review signals, competitor gaps, ad safety, FBA or FBM, inventory risk, private-label fit and an action plan — plus a day-by-day plan for the week. Scores are research aids, not guarantees.</p>'],
    ['What is the Brand Machine?','<p>The Brand Machine turns a researched product into a brand kit: name, story, positioning and logo; listing copy, pricing and a PPC starter plan; and, from Pro, supplier outreach and a launch landing page. One build produces up to 15 documents, downloadable as a ZIP. Review AI output before use.</p>'],
    ['Is the Chrome Extension free?','<p>It\'s free to install from the Chrome Web Store, and it\'s included in every MarketBaaz plan. To see the figures you need a MarketBaaz account, and some features (like keyword research) are included from Pro. Chrome may show a "Proceed with caution" notice for a new publisher — choose "Continue to install".</p>'],
    ['What is included in each subscription plan?','<ul><li><b>Starter</b> — Sales Decoder, product research, Brand Machine (Easy mode), ZIP download, Chrome extension, 90-day plan, AI support.</li><li><b>Pro</b> — 2× Decoder and Brand Machine runs, keyword research, brand/category/seller insights, Advanced &amp; Artist modes, landing page builder, supplier tools.</li><li><b>Scale</b> — 3× Decoder, 2× keyword research, 5× Brand Machine runs, unlimited name screening and AI support.</li></ul><p>See the <a href="#pricing">pricing section</a> for full details.</p>'],
    ['How does subscription billing work?','<p>MarketBaaz is a recurring subscription, billed half-yearly or monthly. All prices include GST and are shown before payment. Half-yearly totals: Starter ₹5,094, Pro ₹14,994, Scale ₹24,594. Included runs are assigned after each successful payment and renewal. You can cancel any time.</p>'],
    ['What is the refund policy?','<p>Charges are generally non-refundable once access is allocated, a generation has started or an asset has been delivered, unless required by law or approved by MarketBaaz. Duplicate charges, incorrect amounts or payments applied to the wrong account should be reported within 7 days. If a generation fails before usable delivery, the run is returned as a service credit.</p><p>Read the full <a href="https://marketbaaz.com/refund-policy" target="_blank" rel="noopener">Refund Policy</a>.</p>'],
    ['What is the Seller Central integration?','<p>An optional, read-only connection to your Amazon Seller Central account that can show your own revenue, orders, units, inventory cover, fees and eligible brand search reports. It is being rolled out in stages, so availability depends on Amazon permissions, account eligibility and your plan. It is not required, MarketBaaz does not ask for your Amazon password, and you can disconnect any time.</p>'],
    ['Does MarketBaaz guarantee sales or profit?','<p>No. Research estimates and AI-generated drafts are informational and need your independent review. Name availability screening is not trademark clearance, and suppliers should be verified by you.</p>'],
    ['Is there a free trial?','<p>The extension page references trial access, but duration and limits are not published here. Please confirm current trial terms with the team before subscribing.</p>'],
    ['How can I contact customer support?','<p>Call +91 92175 29365 (Mon–Sat, 10:00 am – 6:30 pm IST, closed on public holidays) or use the <a href="https://marketbaaz.com/contact" target="_blank" rel="noopener" data-contact="faq_contact">contact page</a>. Inside the app, Ask Baaz — the AI support assistant — answers common questions.</p>']
  ];

  /* ---------------------------------------------------------------
     TRACKING
     dataLayer events (configure tags in GTM on these names):
       mb_page_view       — landing page view (+ attribution params)
       mb_cta_click       — any primary/secondary CTA      {cta_id}
       mb_demo_tab        — demo tab change                {tab}
       mb_chrome_click    — Add to Chrome click            {location}
       mb_pricing_view    — pricing section enters view (once)
       mb_plan_select     — plan card CTA click            {plan, billing, value, currency}
       begin_checkout     — GA4 recommended event on plan CTA
       mb_contact_click   — phone / contact page click     {method}
     PURCHASE: do NOT fire from this page. Fire 'purchase' only on the
     post-payment confirmation page on marketbaaz.com (or server-side from
     the Razorpay webhook via GA4 Measurement Protocol + Meta Conversions
     API), with transaction_id for de-duplication.
     --------------------------------------------------------------- */
  var ATTR_KEYS = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid','gbraid','wbraid','fbclid'];
  var store = {
    get:function(k){ try{ return window.sessionStorage.getItem(k); }catch(e){ return null; } },
    set:function(k,v){ try{ window.sessionStorage.setItem(k,v); }catch(e){} },
    lget:function(k){ try{ return window.localStorage.getItem(k); }catch(e){ return null; } },
    lset:function(k,v){ try{ window.localStorage.setItem(k,v); }catch(e){} }
  };
  function captureAttribution(){
    var params = new URLSearchParams(window.location.search), found = {};
    ATTR_KEYS.forEach(function(k){ var v = params.get(k); if(v){ found[k] = v; } });
    if(Object.keys(found).length){ store.set('mb_attr', JSON.stringify(found)); }
    try{ return JSON.parse(store.get('mb_attr') || '{}'); }catch(e){ return {}; }
  }
  var ATTR = captureAttribution();

  /* Append attribution to every outbound marketbaaz.com link so the
     sign-up / checkout flow can store it against the user. */
  function decorate(a){
    try{
      var u = new URL(a.href);
      if(u.hostname.indexOf('marketbaaz.com') === -1) return;
      Object.keys(ATTR).forEach(function(k){ if(!u.searchParams.has(k)) u.searchParams.set(k, ATTR[k]); });
      a.href = u.toString();
    }catch(e){}
  }
  function decorateAll(root){ (root || document).querySelectorAll('a[data-out]').forEach(decorate); }

  function track(event, data){
    var payload = Object.assign({ event:event }, ATTR, data || {});
    window.dataLayer.push(payload);
    /* Meta Pixel direct (if not using GTM): if(window.fbq) fbq('trackCustom', event, data); (only after consent) */
  }

  /* Consent (Google Consent Mode v2) */
  function grantConsent(){
    gtag('consent','update',{ ad_storage:'granted', ad_user_data:'granted', ad_personalization:'granted', analytics_storage:'granted' });
    track('mb_consent_granted');
    /* [PLACEHOLDER] If loading Meta Pixel directly, inject it here, after consent. */
  }
  function initConsent(){
    var el = document.getElementById('consent'), saved = store.lget('mb_consent');
    if(saved === 'granted'){ grantConsent(); }
    else if(saved !== 'denied'){ el.classList.add('show'); }
    document.getElementById('consentAccept').addEventListener('click', function(){ store.lset('mb_consent','granted'); el.classList.remove('show'); grantConsent(); });
    document.getElementById('consentReject').addEventListener('click', function(){ store.lset('mb_consent','denied'); el.classList.remove('show'); });
    document.getElementById('cookieSettings').addEventListener('click', function(e){ e.preventDefault(); el.classList.add('show'); });
  }

  /* Delegated click tracking */
  document.addEventListener('click', function(e){
    var a = e.target.closest('a,button'); if(!a) return;
    if(a.dataset.cta) track('mb_cta_click', { cta_id:a.dataset.cta });
    if(a.dataset.chrome) track('mb_chrome_click', { location:a.dataset.chrome });
    if(a.dataset.contact) track('mb_contact_click', { method:a.dataset.contact });
    if(a.dataset.plan){
      var p = PLANS.filter(function(x){ return x.id === a.dataset.plan; })[0];
      var value = a.dataset.bill === 'half' ? p.half.total : p.month.mo;
      track('mb_plan_select', { plan:p.id, billing:a.dataset.bill, value:value, currency:'INR' });
      track('begin_checkout', { currency:'INR', value:value, items:[{ item_id:'marketbaaz_' + p.id + '_' + a.dataset.bill, item_name:'MarketBaaz ' + p.name, price:value, quantity:1 }] });
    }
  });

  /* ---------------------------------------------------------------
     HELPERS
     --------------------------------------------------------------- */
  var $ = function(s, r){ return (r || document).querySelector(s); };
  var inr = function(n){ return n.toLocaleString('en-IN'); };
  var check = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  var arrow = '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var esc = function(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); };

  /* ---------------------------------------------------------------
     UI MODULES
     --------------------------------------------------------------- */

  /* Navigation: scrolled state + mobile menu */
  function initNav(){
    var nav = $('#nav'), btn = $('#menuBtn'), menu = $('#mobileMenu');
    var onScroll = function(){ nav.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive:true }); onScroll();
    var close = function(){ menu.classList.remove('open'); btn.setAttribute('aria-expanded','false'); btn.setAttribute('aria-label','Open menu'); };
    btn.addEventListener('click', function(){
      var open = !menu.classList.contains('open');
      menu.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    menu.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', close); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape') close(); });
    window.addEventListener('resize', function(){ if(window.innerWidth > 980) close(); });
  }

  /* Before / After rows + mobile toggle */
  function initBA(){
    var rows = $('#baRows'), wrap = $('#ba');
    var x = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/></svg>';
    var ok = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/></svg>';
    rows.innerHTML = BA.map(function(r){
      return '<div class="ba-row"><div class="ba-cell w">' + x + '<span><span class="sr-only">Without MarketBaaz: </span>' + esc(r[0]) + '</span></div>' +
        '<div class="ba-mid" aria-hidden="true"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>' +
        '<div class="ba-cell m">' + ok + '<span><span class="sr-only">With MarketBaaz: </span>' + esc(r[1]) + '</span></div></div>';
    }).join('');
    wrap.querySelectorAll('.ba-toggle button').forEach(function(b){
      b.addEventListener('click', function(){
        wrap.dataset.view = b.dataset.view;
        wrap.querySelectorAll('.ba-toggle button').forEach(function(o){ o.setAttribute('aria-selected', String(o === b)); });
      });
    });
  }

  /* Demo tabs */
  function mockHTML(kind){
    if(kind === 'sellers'){
      var rows = [['Seller A','FBA','142','₹1,249',82],['Seller B','FBM','38','₹1,099',54],['Seller C','FBA','610','₹1,399',91],['Seller D','FBA','21','₹999',36]];
      return '<div class="mock"><div class="mock-h"><b>Sellers in this niche</b><span class="tag illus">Illustrative demonstration · not live data</span></div>' +
        '<table><thead><tr><th>Seller</th><th>Fulfilment</th><th>Products</th><th>Avg price</th><th>Share</th></tr></thead><tbody>' +
        rows.map(function(r){ return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td><td><div class="meter"><i style="width:' + r[4] + '%"></i></div></td></tr>'; }).join('') +
        '</tbody></table></div>';
    }
    var c = [['Est. category units','48.2K'],['Median price','₹1,180'],['Top-10 brand share','46%'],['Avg reviews','1.3K'],['FBA share','71%'],['New listings (90d)','214']];
    var h = [30,42,38,55,61,58,72,68,80,77,88,84];
    return '<div class="mock"><div class="mock-h"><b>Category snapshot · Kitchen › Bottles</b><span class="tag illus">Illustrative demonstration · not live data</span></div>' +
      '<div class="cat-grid">' + c.map(function(x){ return '<div class="cat"><div class="k">' + x[0] + '</div><div class="v">' + x[1] + '</div></div>'; }).join('') +
      '</div><div class="cat" style="margin-top:10px"><div class="k">Est. monthly demand trend</div><div class="bars">' +
      h.map(function(v,i){ return '<i style="height:' + v + '%;animation-delay:' + (i*0.05) + 's"></i>'; }).join('') + '</div></div></div>';
  }
  /* Video, GIF or YouTube/Vimeo player for a tab that has "media" set */
  function mediaHTML(d){
    var src = d.media, label = esc(d.cap || d.title);
    var yt = src.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
    var vm = src.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if(yt || vm){
      var url = yt ? 'https://www.youtube-nocookie.com/embed/' + yt[1] + '?rel=0' : 'https://player.vimeo.com/video/' + vm[1];
      return '<iframe class="demo-embed" src="' + url + '" title="' + label + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    }
    if(/\.(mp4|webm)(\?.*)?$/i.test(src)){
      var play = d.vsl ? 'controls preload="metadata"' : reduceMotion ? 'controls muted loop preload="metadata"' : 'autoplay muted loop';
      var poster = d.img ? ' poster="' + IMG(d.img, 1920) + '"' : '';
      return '<video class="demo-video" src="' + esc(src) + '" ' + play + ' playsinline' + poster + ' aria-label="' + label + '"></video>';
    }
    return '<img class="shot" src="' + esc(src) + '" alt="' + label + '" decoding="async">';
  }
  function renderDemo(i, focus){
    var d = DEMO[i], panel = $('#demoPanel');
    $('#demoTabs').querySelectorAll('.tab').forEach(function(t, j){ t.setAttribute('aria-selected', String(j === i)); t.tabIndex = j === i ? 0 : -1; });
    panel.setAttribute('aria-labelledby', 'tab-' + d.key);
    var bar = '<div class="browser"><div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i><span class="url">MarketBaaz · ' + esc(d.label) + '</span></div>';
    var media = d.media
      ? bar + mediaHTML(d) + (d.cap ? '<div class="shot-cap"><span>' + esc(d.cap) + '</span></div>' : '') + '</div>'
      : d.mock
      ? '<div class="browser"><div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i><span class="url">MarketBaaz · ' + esc(d.label) + '</span></div>' + mockHTML(d.mock) + '</div>'
      : '<div class="browser"><div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i><span class="url">MarketBaaz · ' + esc(d.label) + '</span></div>' +
        '<img class="shot" src="' + IMG(d.img, 1920) + '" alt="Real screenshot: ' + esc(d.cap) + '" width="1600" height="1000" decoding="async">' +
        '<div class="shot-cap"><span>' + esc(d.cap) + '</span><span class="tag real">Real screenshot</span></div></div>';
    var cta = d.chrome
      ? '<a class="btn btn-primary" href="https://chromewebstore.google.com/detail/abknealimmklhcpbjifhpnpafakeeede" target="_blank" rel="noopener" data-chrome="demo_tab">' + esc(d.cta) + ' ' + arrow + '</a>'
      : '<a class="btn btn-primary" href="' + SIGNUP + '" data-out data-cta="demo_' + d.key + '">' + esc(d.cta) + ' ' + arrow + '</a>';
    panel.innerHTML =
      '<div class="demo-copy demo-fade"><div class="meta"><span class="tag ' + d.plan[0] + '">' + esc(d.plan[1]) + '</span>' + (d.mock && !d.media ? '<span class="tag illus">Illustrative</span>' : '<span class="tag real">Real product</span>') + '</div>' +
      '<h3>' + esc(d.title) + '</h3><p class="exp">' + esc(d.exp) + '</p>' +
      '<div class="benefit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 15 8.5 22 9.3l-5 4.9 1.2 7L12 17.8 5.8 21.2 7 14.2 2 9.3 9 8.5z"/></svg><div><b>Why it matters</b><span>' + esc(d.benefit) + '</span></div></div>' +
      cta + '</div><div class="demo-media demo-fade">' + media + '</div>';
    decorateAll(panel); bindImgFallback(panel);
    if(focus) $('#tab-' + d.key).focus();
  }
  function initDemo(){
    var tabs = $('#demoTabs');
    tabs.innerHTML = DEMO.map(function(d, i){
      return '<button class="tab" role="tab" id="tab-' + d.key + '" aria-controls="demoPanel" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '"><span class="num">0' + (i + 1) + '</span>' + esc(d.label) + '</button>';
    }).join('');
    var cur = 0;
    tabs.querySelectorAll('.tab').forEach(function(t, i){
      t.addEventListener('click', function(){ cur = i; renderDemo(i); track('mb_demo_tab', { tab:DEMO[i].key }); t.scrollIntoView({ block:'nearest', inline:'nearest', behavior: reduceMotion ? 'auto' : 'smooth' }); });
    });
    tabs.addEventListener('keydown', function(e){
      if(e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault(); cur = (cur + (e.key === 'ArrowRight' ? 1 : -1) + DEMO.length) % DEMO.length;
      renderDemo(cur, true); track('mb_demo_tab', { tab:DEMO[cur].key });
    });
    renderDemo(0);
  }

  /* Sales Decoder report cards (expandable) */
  function initReports(){
    var el = $('#reports');
    el.innerHTML = REPORTS.map(function(r, i){
      return '<button type="button" class="rep reveal" aria-expanded="false"><span class="rn">' + String(i + 1).padStart(2,'0') + '</span><h3>' + esc(r[0]) + '</h3>' +
        '<span class="bar" aria-hidden="true"><i data-w="' + r[2] + '"></i></span><span class="more"><span class="more-in">' + esc(r[1]) + ' <em style="font-style:normal;opacity:.65">(Bar = illustrative grade.)</em></span></span></button>';
    }).join('');
    el.querySelectorAll('.rep').forEach(function(b){
      b.addEventListener('click', function(){ b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true')); });
    });
    /* when the section scrolls into view, open the cards one after another (visitors can still close any of them) */
    function openAll(){
      el.querySelectorAll('.rep').forEach(function(b, i){
        setTimeout(function(){ b.setAttribute('aria-expanded', 'true'); }, reduceMotion ? 0 : 350 + i * 220);
      });
    }
    if('IntersectionObserver' in window){
      var io = new IntersectionObserver(function(en){
        if(en[0].isIntersecting){ io.disconnect(); openAll(); }
      }, { threshold: 0.3 });
      io.observe(el);
    } else { openAll(); }
  }

  /* Brand kit list */
  function initKit(){
    $('#kitItems').innerHTML = KIT.map(function(k, i){
      return '<li style="transition-delay:' + (i * 0.07) + 's">' + check + esc(k[0]) + (k[1] === 'pro' ? '<span class="tag pro">From Pro</span>' : '') + '</li>';
    }).join('');
  }

  /* Audience cards */
  function initAudience(){
    $('#audGrid').innerHTML = AUD.map(function(a, i){
      return '<article class="aud reveal" data-d="' + (i % 3) + '"><div class="who"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + a[4] + '"/></svg></span><h3>' + esc(a[0]) + '</h3></div>' +
        '<p class="q">' + esc(a[1]) + '</p><p class="a">' + esc(a[2]) + '</p><div class="use chips"><span>' + esc(a[3]) + '</span></div></article>';
    }).join('');
  }

  /* Pricing cards + billing toggle */
  var bill = 'half';
  function renderPlans(){
    $('#plans').innerHTML = PLANS.map(function(p){
      var price = bill === 'half' ? p.half.mo : p.month.mo;
      var billed = bill === 'half'
        ? 'Billed ₹' + inr(p.half.total) + ' every 6 months<small>Incl. GST · saves ' + p.half.save + '% vs monthly billing</small>'
        : 'Billed ₹' + inr(p.month.mo) + ' every month<small>Incl. GST · switch to half-yearly to save ' + p.half.save + '%</small>';
      return '<article class="plan' + (p.featured ? ' feat' : '') + '">' + (p.featured ? '<span class="badge">Best value</span>' : '') +
        '<h3>' + p.name + '</h3><p class="for">' + esc(p.for) + '</p>' +
        '<div class="price"><span class="amt">₹' + inr(price) + '</span><span class="per">/month</span></div>' +
        '<p class="billed">' + billed + '</p>' +
        '<a class="btn ' + (p.featured ? 'btn-primary' : 'btn-dark') + ' btn-block" href="' + checkoutUrl(p.id, bill) + '" data-out data-plan="' + p.id + '" data-bill="' + bill + '">Choose ' + p.name + ' ' + arrow + '</a>' +
        '<div class="inc"><b>' + (p.lead || 'What\'s included:') + '</b><ul>' +
        p.inc.map(function(f){ return '<li>' + check + '<span>' + esc(f[0]) + (f[1] ? '<em>' + f[1] + '</em>' : '') + '</span></li>'; }).join('') +
        '</ul></div></article>';
    }).join('');
    decorateAll($('#plans'));
  }
  function initPricing(){
    document.querySelectorAll('.bill-toggle button').forEach(function(b){
      b.addEventListener('click', function(){
        bill = b.dataset.bill;
        document.querySelectorAll('.bill-toggle button').forEach(function(o){ o.setAttribute('aria-pressed', String(o === b)); });
        renderPlans(); track('mb_billing_toggle', { billing:bill });
      });
    });
    renderPlans();
  }

  /* FAQ accordion */
  function initFAQ(){
    var list = $('#faqList');
    list.innerHTML = FAQ.map(function(q, i){
      return '<div class="qa"><h3><button type="button" aria-expanded="false" aria-controls="faq-a' + i + '" id="faq-q' + i + '">' + esc(q[0]) +
        '<span class="pm" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span></button></h3>' +
        '<div class="ans" id="faq-a' + i + '" role="region" aria-labelledby="faq-q' + i + '"><div>' + q[1] + '</div></div></div>';
    }).join('');
    list.querySelectorAll('.qa button').forEach(function(b){
      b.addEventListener('click', function(){
        var qa = b.closest('.qa'), open = !qa.classList.contains('open');
        qa.classList.toggle('open', open); b.setAttribute('aria-expanded', String(open));
        if(open) track('mb_faq_open', { question:b.textContent.trim().slice(0,80) });
      });
    });
  }

  /* Testimonial carousel dots (mobile) */
  function initTestimonials(){
    var track_ = $('#tstTrack'), dots = $('#tstDots'), cards = track_.querySelectorAll('.tst');
    dots.innerHTML = Array.prototype.map.call(cards, function(_, i){ return '<button type="button" aria-label="Show testimonial ' + (i + 1) + '"' + (i === 0 ? ' aria-current="true"' : '') + '></button>'; }).join('');
    var btns = dots.querySelectorAll('button');
    btns.forEach(function(b, i){ b.addEventListener('click', function(){ track_.scrollTo({ left:cards[i].offsetLeft - track_.offsetLeft - parseFloat(getComputedStyle(track_).paddingLeft), behavior: reduceMotion ? 'auto' : 'smooth' }); }); });
    var t; track_.addEventListener('scroll', function(){
      clearTimeout(t); t = setTimeout(function(){
        var idx = Math.round(track_.scrollLeft / (cards[0].offsetWidth + 14));
        btns.forEach(function(b, i){ if(i === idx) b.setAttribute('aria-current','true'); else b.removeAttribute('aria-current'); });
      }, 60);
    }, { passive:true });
  }

  /* Personal Mastery day grid */
  function initDayGrid(){
    var g = $('#dayGrid'), html = '';
    for(var i = 0; i < 45; i++){ html += '<i' + (i < 31 ? ' class="on"' : '') + '></i>'; }
    g.innerHTML = html;
  }

  /* Animated counters */
  function countUp(el){
    var end = parseInt(el.dataset.count, 10); if(isNaN(end)) return;
    if(reduceMotion){ el.textContent = end.toLocaleString('en-IN'); return; }
    var dur = 1400, start = null;
    function step(ts){
      if(!start) start = ts;
      var p = Math.min((ts - start) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * e).toLocaleString('en-IN');
      if(p < 1) requestAnimationFrame(step);
    }
    el.textContent = '0'; requestAnimationFrame(step);
  }

  /* Scroll observers: reveals, counters, bars, timeline, kit, pricing view, sticky CTA */
  function initObservers(){
    if(!('IntersectionObserver' in window)){
      document.querySelectorAll('.reveal').forEach(function(e){ e.classList.add('in'); });
      document.querySelectorAll('.rep .bar i').forEach(function(i){ i.style.width = i.dataset.w + '%'; });
      $('#steps').classList.add('in'); $('#kit').classList.add('in'); return;
    }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(!en.isIntersecting) return;
        var t = en.target; t.classList.add('in');
        t.querySelectorAll && t.querySelectorAll('[data-count]').forEach(countUp);
        if(t.classList.contains('rep')){ var bar = t.querySelector('.bar i'); if(bar) bar.style.width = bar.dataset.w + '%'; }
        io.unobserve(t);
      });
    }, { threshold:0.14, rootMargin:'0px 0px -40px 0px' });
    document.querySelectorAll('.reveal, #steps, #kit').forEach(function(e){ io.observe(e); });

    /* Pricing section view (fires once) */
    var pricingSeen = false;
    new IntersectionObserver(function(en){
      if(en[0].isIntersecting && !pricingSeen){ pricingSeen = true; track('mb_pricing_view'); }
    }, { threshold:0.25 }).observe($('#pricing'));

    /* Sticky mobile CTA: show after hero, hide over pricing + final CTA + footer */
    var sticky = $('#stickyCta'), heroOut = false, blockers = new Set();
    var update = function(){
      var show = heroOut && blockers.size === 0;
      sticky.classList.toggle('show', show); sticky.setAttribute('aria-hidden', String(!show));
      sticky.querySelector('a').tabIndex = show ? 0 : -1;
    };
    new IntersectionObserver(function(en){ heroOut = !en[0].isIntersecting; update(); }, { threshold:0 }).observe($('.hero-ctas'));
    var bo = new IntersectionObserver(function(en){
      en.forEach(function(e){ if(e.isIntersecting) blockers.add(e.target); else blockers.delete(e.target); }); update();
    }, { threshold:0 });
    ['#pricing', '#final', '.footer'].forEach(function(s){ bo.observe($(s)); });
  }

  /* Image fallback: show a neutral pattern if a remote asset fails */
  function bindImgFallback(root){
    (root || document).querySelectorAll('img').forEach(function(img){
      if(img.dataset.fb) return; img.dataset.fb = '1';
      img.addEventListener('error', function(){ img.classList.add('img-missing'); img.removeAttribute('srcset'); }, { once:true });
    });
  }

  /* ---------------------------------------------------------------
     INIT
     --------------------------------------------------------------- */
  initNav(); initBA(); initDemo(); initReports(); initKit(); initAudience(); initPricing(); initFAQ(); initTestimonials(); initDayGrid();
  decorateAll(); bindImgFallback(); initObservers(); initConsent();
  var yr = $('#yr'); if(yr) yr.textContent = new Date().getFullYear();
  track('mb_page_view', { page_type:'paid_landing' });
})();
