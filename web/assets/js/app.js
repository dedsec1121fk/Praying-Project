(()=>{
  'use strict';

  const entries=Array.isArray(window.ORTHODOX_ENTRIES)?window.ORTHODOX_ENTRIES:[];
  const cardGrid=document.getElementById('cardGrid');
  const search=document.getElementById('search');
  const matchCount=document.getElementById('matchCount');
  const emptyState=document.getElementById('emptyState');
  const catalogSection=document.getElementById('catalogSection');
  const scrollTrack=document.getElementById('scrollTrack');
  const scrollThumb=document.getElementById('scrollThumb');
  const scrollPercent=document.getElementById('scrollPercent');
  const modal=document.getElementById('detailModal');
  const byId=new Map(entries.map(e=>[e.id,e]));
  const storageGet=(k,f)=>{try{return localStorage.getItem(k)||f}catch(_){return f}};
  const storageSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(_){}}

  const state={
    lang:(window.ORTHODOX_BOOT_LANG==='el'?'el':window.ORTHODOX_BOOT_LANG==='en'?'en':storageGet('orthodox-lang','en')),
    query:'',
    active:null,
    tab:'description'
  };

  const UI={
    en:{
      title:'Orthodox Saints',search:'Search saints, beings, Psalms, parables, stories…',none:'No matches',
      feastDay:'Feast / commemoration',scripture:'Scripture / tradition',description:'Description',story:'Story',prayer:'Prayer',notes:'Notes & cautions',
      overview:'Known account',identity:'Identity & Orthodox context',sources:'Sources & limits',commemoration:'Commemoration & veneration',names:'Names & aliases',
      notVenerated:'Biblical context: this entry is not presented as a saint and no prayer is addressed to this figure.',
      source:'Primary source / reference',imageSource:'Image source',localIllustration:'Local illustrative icon',detailed:'Expanded source-based profile',localRecord:'Complete local record',
      result:'match',results:'matches',detailLoading:'Loading full profile…',detailError:'The full local profile could not be loaded.',
      startup:'Preparing the saints catalog',startupSub:'Loading the catalog and the first visible icons…',
      ready:'Catalog ready',metadata:'Search details & associations',
      category:{christ:'Christ & Spirit',theotokos:'Theotokos',angel:'Angel / Heavenly Power',forefather:'Forefather',righteous:'Old Testament Righteous',prophet:'Prophet',apostle:'Apostle / Evangelist','nt-saint':'New Testament Saint','church-saint':'Church Saint',feast:'Feast','biblical-context':'Biblical Context',parable:'Parable',psalm:'Psalm','scripture-story':'Scripture Story'}
    },
    el:{
      title:'Ορθόδοξοι Άγιοι',search:'Αναζήτησε αγίους, όντα, Ψαλμούς, παραβολές, ιστορίες…',none:'Δεν βρέθηκαν αποτελέσματα',
      feastDay:'Εορτή / μνήμη',scripture:'Γραφή / παράδοση',description:'Περιγραφή',story:'Ιστορία',prayer:'Προσευχή',notes:'Σημειώσεις & επιφυλάξεις',
      overview:'Γνωστή διήγηση',identity:'Ταυτότητα & ορθόδοξο πλαίσιο',sources:'Πηγές & όρια',commemoration:'Μνήμη & τιμή',names:'Ονόματα & εναλλακτικές',
      notVenerated:'Βιβλικό πλαίσιο: η καταχώριση δεν παρουσιάζεται ως άγιος και δεν απευθύνεται προσευχή σε αυτό το πρόσωπο.',
      source:'Κύρια πηγή / αναφορά',imageSource:'Πηγή εικόνας',localIllustration:'Τοπική εικονογραφική απεικόνιση',detailed:'Εκτεταμένο προφίλ βασισμένο σε πηγές',localRecord:'Πλήρης τοπική καταγραφή',
      result:'αποτέλεσμα',results:'αποτελέσματα',detailLoading:'Φόρτωση πλήρους προφίλ…',detailError:'Δεν ήταν δυνατή η φόρτωση του πλήρους τοπικού προφίλ.',
      startup:'Προετοιμασία του καταλόγου των αγίων',startupSub:'Φόρτωση του καταλόγου και των πρώτων ορατών εικόνων…',
      ready:'Ο κατάλογος είναι έτοιμος',metadata:'Στοιχεία αναζήτησης & συσχετισμοί',
      category:{christ:'Χριστός & Πνεύμα',theotokos:'Θεοτόκος',angel:'Άγγελος / Ουράνια Δύναμη',forefather:'Προπάτορας',righteous:'Δίκαιος Παλαιάς Διαθήκης',prophet:'Προφήτης',apostle:'Απόστολος / Ευαγγελιστής','nt-saint':'Άγιος Καινής Διαθήκης','church-saint':'Άγιος Εκκλησίας',feast:'Εορτή','biblical-context':'Βιβλικό Πλαίσιο',parable:'Παραβολή',psalm:'Ψαλμός','scripture-story':'Βιβλική Ιστορία'}
    }
  };

  const norm=s=>(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  function locText(value,lang=state.lang){
    let s=value==null?'':String(value);
    if(lang==='el'&&typeof window.ORTHODOX_LOCALIZE_EL==='function')s=window.ORTHODOX_LOCALIZE_EL(s);
    return s;
  }
  // Startup search contains names only. Rich search metadata is loaded after
  // the catalog opens, so it never delays the loading screen.
  const searchIndex=new Map(entries.map(e=>[e.id,norm([e.name?.en,e.name?.el].join(' '))]));
  let searchMetadataLoaded=false,searchMetadataPromise=null;
  function mergeSearchMetadata(){
    const extra=window.ORTHODOX_SEARCH_INDEX||{};
    for(const e of entries){
      const base=[e.name?.en,e.name?.el].join(' ');
      searchIndex.set(e.id,norm(`${base} ${extra[e.id]||''}`));
    }
    searchMetadataLoaded=true;
  }
  function ensureSearchMetadata(){
    if(searchMetadataLoaded)return Promise.resolve();
    if(searchMetadataPromise)return searchMetadataPromise;
    searchMetadataPromise=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src='web/data/search-index.js?v=29';script.async=true;
      script.onload=()=>{mergeSearchMetadata();script.remove();resolve();if(state.query.trim())renderCards()};
      script.onerror=()=>{script.remove();searchMetadataPromise=null;reject(new Error('Could not load search metadata'))};
      document.head.appendChild(script);
    });
    return searchMetadataPromise;
  }
  const bible={id:'holy-bible',name:{en:'Holy Bible',el:'Αγία Γραφή'},image:'web/images/catalog/holy-bible.svg',category:'bible'};
  searchIndex.set(bible.id,norm('Holy Bible Scripture Old New Testament Αγία Γραφή Βίβλος Παλαιά Καινή Διαθήκη'));
  const featuredIds=['jesus-christ','holy-spirit','theotokos','archangel-michael','archangel-gabriel','archangel-raphael','john-baptist','peter','paul','andrew','john-theologian','james-zebedee','mary-magdalene','stephen','george','demetrios','nicholas','nektarios','john-chrysostom','basil-great','gregory-theologian','gregory-palamas','constantine-helen','paisios','porphyrios','seraphim-sarov','spyridon','athanasius-great','cyril-alexandria','maximus-confessor','isaac-syrian','mary-egypt','moses','elijah','david','daniel','abraham','sarah','isaac','jacob','joseph-patriarch','noah','job','pentecost','nativity-christ','theophany','transfiguration','dormition','annunciation','pascha'];
  const featuredSet=new Set(featuredIds);
  const ordered=[...entries].sort((a,b)=>{
    const af=featuredSet.has(a.id), bf=featuredSet.has(b.id);
    if(af!==bf) return af?-1:1;
    const an=locText(a.name?.en||a.id,'en').toLowerCase();
    const bn=locText(b.name?.en||b.id,'en').toLowerCase();
    return an.localeCompare(bn);
  });

  ordered.unshift(bible);
  function matches(){
    const q=norm(state.query.trim());
    if(!q)return ordered;
    const terms=q.split(/\s+/).filter(Boolean);
    return ordered.filter(e=>{const hay=searchIndex.get(e.id)||'';return terms.every(term=>hay.includes(term))});
  }

  function imageUrl(path){try{return new URL(path,document.baseURI).href}catch(_){return path}}
  const fallbackIcon='data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><rect width="160" height="160" rx="80" fill="#203b66"/><circle cx="80" cy="80" r="60" fill="#d6a93c" stroke="#fff3b7" stroke-width="5"/><text x="80" y="105" text-anchor="middle" font-family="Georgia,serif" font-size="68" fill="#17203c">☦</text></svg>`);
  function thumbChain(e){
    const chain=[];
    if(e.imageLocalReal) chain.push(imageUrl(e.imageLocalReal));
    if(e.image) chain.push(imageUrl(e.image));
    chain.push(fallbackIcon);
    return [...new Set(chain)];
  }
  function setIcon(img,e){
    if(img.dataset.entry===e.id && img.hasAttribute('src'))return;
    const connection=navigator.connection;
    const compact=img.id!=='modalImage' && (connection?.saveData || /2g|3g/.test(connection?.effectiveType||''));
    const chain=thumbChain(compact?{...e,imageLocalReal:null}:e);
    if(img.id!=='modalImage'&&e.imageLocalReal&&!compact){
      img.style.backgroundImage='url("'+imageUrl(e.image)+'")';
      img.style.backgroundSize='contain';
    }
    img.dataset.entry=e.id;
    let i=0;
    img.onload=()=>{img.style.backgroundImage=''};
    img.onerror=()=>{
      if(++i>=chain.length){img.onerror=null;return}
      img.src=chain[i];
      if(img.id==='modalImage')updateCredit(e);
    };
    img.src=chain[0];
  }

  let activeDetail=null;
  let detailLoadToken=0;
  function unloadActiveDetails(){
    detailLoadToken++;
    activeDetail=null;
    const body=document.getElementById('tabBody');if(body)body.replaceChildren();
    const credit=document.getElementById('modalImageCredit');if(credit){credit.hidden=true;credit.removeAttribute('href');credit.textContent=''}
    const img=document.getElementById('modalImage');if(img){img.onerror=null;img.removeAttribute('src');img.alt=''}
  }
  function showModalSafe(){if(typeof modal.showModal==='function'){try{modal.showModal();return}catch(_){}}modal.setAttribute('open','');modal.classList.add('fallback-open')}
  function closeModalSafe(){
    if(typeof modal.close==='function'){try{modal.close()}catch(_){modal.removeAttribute('open')}}else modal.removeAttribute('open');
    modal.classList.remove('fallback-open');unloadActiveDetails();state.active=null;state.tab='description';
  }

  const DETAIL_WARM_CACHE='praying-project-detail-bundles-v29';
  const OFFLINE_CACHE='praying-project-offline-v29';
  function detailBundleUrl(e){return `web/data/detail-bundles/${e.detailBundle}?v=29`}
  function detailView(e){return activeDetail?.id===e.id?Object.assign({},e,activeDetail.data):e}
  async function cachedBundleResponse(e){
    if(!('caches' in window))return null;
    const url=detailBundleUrl(e);
    try{
      const warm=await caches.open(DETAIL_WARM_CACHE);
      const hit=await warm.match(url,{ignoreSearch:true});if(hit)return hit;
      const offline=await caches.open(OFFLINE_CACHE);
      return await offline.match(url,{ignoreSearch:true});
    }catch(_){return null}
  }
  async function ensureDetails(e){
    if(!e.detailBundle)throw new Error('Missing detail bundle');
    const token=++detailLoadToken;
    const url=detailBundleUrl(e);
    let response=await cachedBundleResponse(e);
    let data;
    if(response){
      try{data=(await response.json()).entries?.[e.id]}catch(_){}
    }
    if(!data){
      const controller=new AbortController();
      const timeout=setTimeout(()=>controller.abort(),15000);
      try{
        response=await fetch(url,{cache:'reload',credentials:'same-origin',signal:controller.signal});
        if(!response.ok)throw new Error('Profile request failed: '+response.status);
        const raw=await response.text();
        data=JSON.parse(raw).entries?.[e.id];
        if(!data)throw new Error('Missing profile: '+e.id);
        if('caches' in window)caches.open(DETAIL_WARM_CACHE)
          .then(cache=>cache.put(url,new Response(raw,{headers:{'Content-Type':'application/json'}}))).catch(()=>{});
      }finally{clearTimeout(timeout)}
    }
    if(token!==detailLoadToken||state.active!==e.id)throw new Error('Detail load cancelled');
    activeDetail={id:e.id,data};return data;
  }

  function setModalMedia(e){
    const lang=state.lang, img=document.getElementById('modalImage');
    setIcon(img,e); img.alt=locText(e.name?.[lang]||e.name?.en||'',lang);
    updateCredit(e);
  }
  function updateCredit(e){
    const lang=state.lang,img=document.getElementById('modalImage'),credit=document.getElementById('modalImageCredit');
    if(e.imageLocalReal&&img.src===imageUrl(e.imageLocalReal)&&e.imageMeta?.sourceUrl){
      credit.hidden=false; credit.href=e.imageMeta.sourceUrl;
      const license=locText(e.imageMeta.license||'',lang);
      credit.textContent=lang==='el'?`${UI.el.imageSource} — Wikimedia Commons${license?` — ${license}`:''}`:locText(e.imageMeta.credit?.en||UI.en.imageSource,'en');
    }else if(!e.imageLocalReal&&img.src!==fallbackIcon&&e.imageQuality?.label){
      credit.hidden=false; credit.removeAttribute('href'); credit.textContent=locText(e.imageQuality.label?.[lang]||e.imageQuality.label?.en||'',lang);
    }else{
      credit.hidden=false; credit.removeAttribute('href'); credit.textContent=UI[lang].localIllustration;
    }
  }
  function escapeHtml(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
  function addSection(body,title,text,cls=''){text=locText(text);title=locText(title);if(!text)return;const section=document.createElement('section');section.className='profile-section'+(cls?` ${cls}`:'');const h=document.createElement('h3');h.textContent=title;const p=document.createElement('p');p.textContent=text;section.append(h,p);body.append(section)}
  const furtherReading={
  "david-gareji": "https://www.oca.org/saints/lives/2047/06/09/502-saint-david-gareji-and-venerable-lucian-spiritual-son-of-saint-d",
  "david-gareja": "https://www.oca.org/saints/lives/2047/06/09/502-saint-david-gareji-and-venerable-lucian-spiritual-son-of-saint-d",
  "life-giving-spring": "https://www.oca.org/saints/lives/1000/04/05/32-bright-friday-the-life-giving-fountain-of-the-mother-of-god",
  "all-saints-north-america": "https://www.oca.org/saints/lives/2024/07/07/49-synaxis-of-the-saints-of-north-america",
  "clean-monday": "https://www.goarch.org/-/did-you-know-clean-monday-march-18",
  "raphail-nicholas-irene": "https://www.oca.org/saints/lives/2024/04/09/108897-new-martyrs-raphael-nicholas-and-irene-of-lesbos",
  "leave-taking-pascha": "https://www.oca.org/saints/lives/9999/08/04/41-leavetaking-of-pascha",
  "chrysostomos-smyrna": "https://orthodoxwiki.org/Chrysostomos_%28Kalafatis%29_of_Smyrna",
  "fathers-seven-councils": "https://www.oca.org/orthodoxy/the-orthodox-faith/church-history/eighth-century/iconoclasm",
  "dormition": "https://www.oca.org/orthodoxy/the-orthodox-faith/worship/the-church-year/dormition-of-the-theotokos",
  "nativity-theotokos": "https://www.oca.org/orthodoxy/the-orthodox-faith/worship/the-church-year/nativity-of-the-theotokos",
  "entry-theotokos": "https://www.oca.org/saints/lives/2026/11/21/103357-the-entry-of-the-most-holy-mother-of-god-into-the-temple",
  "all-saints-local": "https://www.oca.org/saints/all-lives/2014/06/22",
  "new-martyrs-constantinople": "https://www.oca.org/saints/all-lives/0203/05/01"
};
  function profileSources(e,k){
    const sources=[],seen=new Set();
    function add(item){
      const key=item.url||JSON.stringify(item.label);
      if(!key||seen.has(key))return;
      seen.add(key);sources.push(item);
    }
    if(furtherReading[e.id])add({url:furtherReading[e.id],label:{
      en:'Further reading · '+e.name.en,el:'Περαιτέρω ανάγνωση · '+e.name.el+' (EN)'}});
    const months='January February March April May June July August September October November December'.split(' ');
    const date=String(e.feast?.en||'').match(/\b(\d{1,2}) (\w+)/);
    const month=date&&months.indexOf(date[2])+1;
    const existing=[...(e.sources||[]),...(k?.sources||[])];
    for(const src of existing){
      if(!src||/^https:\/\/www\.oca\.org\/fs\/?$|goarch\.org\/-\/social-ethos/.test(src.url||''))continue;
      if(src.url?.includes('/saints/lives?q=')&&(month||furtherReading[e.id]))continue;
      add(src);
    }
    if(month&&+date[1]>0&&+date[1]<=31){
      const stamp='2024/'+String(month).padStart(2,'0')+'/'+date[1].padStart(2,'0');
      add({url:'https://www.oca.org/saints/all-lives/'+stamp,label:{
        en:'Orthodox Church in America · Lives for '+date[0],
        el:'Ορθόδοξη Εκκλησία Αμερικής · Βίοι της ημέρας (EN)'}});
    }
    if(!sources.some(x=>x.url)&&!['biblical-context','psalm','scripture-story','parable'].includes(e.category)){
      add({url:'https://www.oca.org/saints/lives?q='+encodeURIComponent(e.name.en.replace(/^Saint /,'')),label:{
        en:'Search the OCA Lives of the Saints for '+e.name.en,el:'Αναζήτηση στους Βίους της Ορθόδοξης Εκκλησίας Αμερικής (EN)'}});
    }
    return sources;
  }
  function addSources(body,sources,lang){
    if(!Array.isArray(sources)||!sources.length)return;const section=document.createElement('section');section.className='profile-section';const h=document.createElement('h3');h.textContent=lang==='el'?'Πηγές & περαιτέρω ανάγνωση':'Sources & further reading';const ul=document.createElement('ul');ul.className='source-list';
    for(const s of sources){if(!s)continue;let label=(s.label&&((typeof s.label==='object'&&s.label[lang])||s.label.en))||s.url;if(!label)continue;label=locText(label,lang);const li=document.createElement('li');if(s.url){const a=document.createElement('a');a.href=s.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=label;li.append(a)}else{const span=document.createElement('span');span.textContent=label;li.append(span)}ul.append(li)}
    section.append(h,ul);body.append(section);
  }
  function metadataPairs(meta,lang){
    if(!meta||typeof meta!=='object')return [];
    const preferred=lang==='el'?['_el','_en']:['_en','_el'];
    const labelMap={era:{en:'Era',el:'Εποχή'},location:{en:'Location',el:'Τόπος'},type:{en:'Type',el:'Τύπος'},patronage:{en:'Patronage / intercession association',el:'Προστασία / συσχετισμός πρεσβείας'},associations:{en:'Associations',el:'Συσχετισμοί'},themes:{en:'Themes',el:'Θέματα'},liturgical_context:{en:'Liturgical context',el:'Λειτουργικό πλαίσιο'},lxx_number:{en:'Septuagint number',el:'Αριθμός Ο΄'},common_number:{en:'Common number',el:'Συνήθης αριθμός'},teacher:{en:'Teacher',el:'Διδάσκαλος'}};
    const seen=new Set(),out=[];
    for(const [key,val] of Object.entries(meta)){
      if(key==='metadataSource'||key==='search_aliases'||key==='significance_en'||key==='significance_el')continue;
      let base=key,rank=2;
      for(let i=0;i<preferred.length;i++)if(key.endsWith(preferred[i])){base=key.slice(0,-preferred[i].length);rank=i;break}
      if(seen.has(base)&&rank>0)continue;
      if(key.endsWith('_en')&&lang==='el'&&meta[base+'_el']!=null)continue;
      if(key.endsWith('_el')&&lang==='en'&&meta[base+'_en']!=null)continue;
      const text=Array.isArray(val)?val.join(' • '):String(val??'').trim();if(!text)continue;
      // Never leak untranslated English metadata into the Greek UI. If a
      // Greek-specific counterpart is unavailable, omit that chip instead of
      // pretending it is translated. Numbers and punctuation-only values are
      // still safe to display.
      if(lang==='el'&&/[A-Za-z]/.test(text)&&!/[\u0370-\u03ff\u1f00-\u1fff]/.test(text))continue;
      seen.add(base);
      const pretty=(labelMap[base]?.[lang])||base.replace(/_/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
      out.push([pretty,text]);
    }
    return out;
  }
  function addMetadata(body,meta,lang){
    const pairs=metadataPairs(meta,lang);if(!pairs.length)return;
    const section=document.createElement('section');section.className='profile-section metadata-section';
    const h=document.createElement('h3');h.textContent=UI[lang].metadata;
    const grid=document.createElement('div');grid.className='metadata-grid';
    for(const [label,value] of pairs){const item=document.createElement('div');const b=document.createElement('b');b.textContent=label;const span=document.createElement('span');span.textContent=locText(value,lang);item.append(b,span);grid.append(item)}
    section.append(h,grid);body.append(section);
  }
  function populateModalLoading(e,error=false){
    const lang=state.lang; modal.dataset.loading=error?'error':'true';
    setModalMedia(e);
    document.getElementById('modalName').textContent=locText(e.name?.[lang]||e.name?.en||e.id,lang);
    document.getElementById('modalRole').textContent='';
    document.getElementById('modalFeast').textContent='…'; document.getElementById('modalScripture').textContent='…';
    document.getElementById('modalCategory').textContent=UI[lang].category[e.category]||locText(e.category,lang);
    const body=document.getElementById('tabBody');body.replaceChildren(); const status=document.createElement('div'); status.className='detail-loading';
    status.innerHTML=`<span class="detail-spinner" aria-hidden="true"></span><strong>${escapeHtml(error?UI[lang].detailError:UI[lang].detailLoading)}</strong>`; body.append(status);
    if(error){
      status.querySelector('.detail-spinner')?.remove();
      const retry=document.createElement('button');
      retry.type='button';retry.className='retry-detail';
      retry.textContent=lang==='el'?'Δοκιμάστε ξανά':'Try again';
      retry.onclick=()=>openEntry(e.id);status.append(retry);
    }
    document.getElementById('modalNotice').hidden=true; document.querySelectorAll('.tab').forEach(t=>{t.disabled=true;t.classList.toggle('active',t.dataset.tab===state.tab)});
  }
  const catalogNotes=[
  "Η ζωή και η διακονία του προσώπου μαρτυρούν πίστη, μετάνοια, προσευχή, αγάπη και σταθερότητα στον Χριστό.",
  "This compact entry is intended for discovery; consult an Orthodox synaxarion for the full life and hymns.",
  "Η σύντομη καταχώριση προορίζεται για ανακάλυψη· για πλήρη βίο και ύμνους συμβουλευτείτε ορθόδοξο συναξάρι.",
  "This concise entry is included so the searchable biblical network covers more of Scripture.",
  "Η σύντομη καταχώριση προστέθηκε ώστε ο αναζητήσιμος βιβλικός ιστός να καλύπτει περισσότερα πρόσωπα της Γραφής.",
  "The entry provides a compact point of reference for the feast within the wider network.",
  "Η καταχώριση δίνει ένα σύντομο σημείο αναφοράς μέσα στον ευρύτερο ιστό.",
  "This index-style entry helps make lesser-known names and beings searchable without presenting them as saints.",
  "Η συνοπτική καταχώριση βοηθά να αναζητούνται λιγότερο γνωστά ονόματα και όντα χωρίς να παρουσιάζονται ως άγιοι.",
  "Η συνοπτική καταχώριση προορίζεται για ανακάλυψη· για πλήρη βίο και λειτουργικά κείμενα συμβουλευτείτε συναξάρι.",
  "Η τοπική καταχώριση καταγράφει τη θέση του προσώπου στη μνήμη της Εκκλησίας και τη σχετική εορτή."
];
  function populateModal(){
    const base=byId.get(state.active); if(!base||activeDetail?.id!==base.id)return; const e=detailView(base),lang=state.lang;
    modal.dataset.loading='false'; document.querySelectorAll('.tab').forEach(t=>t.disabled=false);
    setModalMedia(e);
    document.getElementById('modalName').textContent=locText(e.name?.[lang]||e.name?.en||e.id,lang);
    document.getElementById('modalRole').textContent=locText(e.role?.[lang]||e.role?.en||'',lang);
    document.getElementById('modalFeast').textContent=locText(e.feast?.[lang]||e.feast?.en||'—',lang);
    document.getElementById('modalScripture').textContent=locText(e.scriptureText?.[lang]||e.scriptureText?.en||e.scripture||'—',lang);
    document.getElementById('modalCategory').textContent=UI[lang].category[e.category]||locText(e.category,lang);
    const body=document.getElementById('tabBody'); body.replaceChildren();
    if(state.tab==='description'){
      window.Bible?.references(body,e);
      addMetadata(body,e.metadata,lang);
      addSection(body,UI[lang].description,(e.description&&e.description[lang])||(e.description&&e.description.en)||(e.story&&e.story[lang])||(e.story&&e.story.en)||'—','description-section');
    }else if(state.tab==='story'){
      const local=v=>typeof v==='string'?v:(v?.[lang]||v?.en||'');
      const seen=new Set();
      function section(title,value,cls='long'){
        const t=catalogNotes.reduce((text,note)=>text.replace(note,''),String(local(value))).trim();
        const key=t.replace(/\s+/g,' ');
        if(!key||seen.has(key)||[...seen].some(previous=>previous.length>100&&previous.includes(key)&&key.length>80))return;
        seen.add(key);addSection(body,local(title),t,cls);
      }
      const k=e.knowledge?.[lang]||e.knowledge?.en;
      const profile=e.profile?.[lang]||e.profile?.en;
      section(UI[lang].story,local(e.story)||profile?.overview||e.description);
      if(e.description&&local(e.description).length>local(e.story).length+90)section(UI[lang].description,e.description);
      window.Bible?.references(body,e,true);
      addSources(body,profileSources(e,k),lang);
      const label=local(e.contentQuality?.label);
      if(label){
        const badge=document.createElement('div');badge.className='profile-quality';
        badge.textContent=label;body.append(badge);
      }
      if(k?.sections?.length){
        for(const item of k.sections)section(item.title,item.text);
      }else if(profile){
        for(const key of ['overview','identity','sources','commemoration','names'])section(UI[lang][key]||key,profile[key]);
      }
      if(!seen.size)section(UI[lang].story,lang==='el'?'Δεν υπάρχει ακόμη αφήγηση.':'No narrative is available yet.');
      section(lang==='el'?'Τεκμηρίωση & βεβαιότητα':'Evidence & certainty',e.contentQuality?.note,'quality-note');

    }else if(state.tab==='prayer'){
      addSection(body,UI[lang].prayer,(e.prayer&&e.prayer[lang])||(e.prayer&&e.prayer.en)||'—','prayer-section');
    }
    const notice=document.getElementById('modalNotice'); const showContextNotice=e.venerated===false&&!['psalm','parable','scripture-story'].includes(e.category); notice.hidden=!showContextNotice; notice.textContent=UI[lang].notVenerated;
    document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active',t.dataset.tab===state.tab));
  }
  async function openEntry(id){
    if(id===bible.id){
      if(window.Bible)window.Bible.open();
      else{
        const script=document.createElement('script');
        script.src='web/assets/js/reader.js?v=31';
        script.onload=()=>window.Bible?.open();
        script.onerror=()=>alert(state.lang==='el'?'Ελέγξτε τη σύνδεσή σας και δοκιμάστε ξανά.':'Check your connection and try again.');
        document.head.append(script);
      }
      return;
    }
    const e=byId.get(id); if(!e)return;
    unloadActiveDetails(); state.active=id; state.tab='story'; modal.scrollTop=0; modal.querySelector('.modal-content').scrollTop=0; populateModalLoading(e); showModalSafe();
    try{ await ensureDetails(e); if(state.active!==id)return; modal.dataset.loading='false'; document.querySelectorAll('.tab').forEach(t=>t.disabled=false); populateModal(); }
    catch(err){ if(err.message==='Detail load cancelled')return;console.error(err); if(state.active===id)populateModalLoading(e,true); }
  }

  function createCard(e,priority=false){
    const card=document.createElement('button');
    card.type='button'; card.className='saint-card'; card.dataset.id=e.id; card.dataset.category=e.category;
    card.setAttribute('aria-label',locText(e.name?.[state.lang]||e.name?.en||e.id,state.lang));
    const media=document.createElement('div'); media.className='saint-card-media';
    const img=document.createElement('img');
    img.loading=priority?'eager':'lazy'; img.decoding='async'; img.alt=locText(e.name?.[state.lang]||e.name?.en||'',state.lang); setIcon(img,e);
    media.append(img);
    const name=document.createElement('div'); name.className='saint-card-name'; name.textContent=locText(e.name?.[state.lang]||e.name?.en||e.id,state.lang);
    card.append(media,name);
    card.addEventListener('click',()=>openEntry(e.id));
    return card;
  }

  let renderFrame;
  function renderCards(){
    cancelAnimationFrame(renderFrame);
    const list=matches();
    emptyState.hidden=!!list.length;
    matchCount.textContent=state.query.trim()?`${list.length} ${list.length===1?UI[state.lang].result:UI[state.lang].results}`:`${ordered.length}`;
    cardGrid.replaceChildren();
    let offset=0;
    function appendBatch(){
      const frag=document.createDocumentFragment();
      const end=Math.min(offset+(offset?64:32),list.length);
      while(offset<end)frag.append(createCard(list[offset++],offset<=12));
      cardGrid.append(frag);
      if(offset<list.length)renderFrame=requestAnimationFrame(appendBatch);
      else requestAnimationFrame(updateScrollGuide);
    }
    appendBatch();
  }

  function translate(skipRender=false){
    document.documentElement.lang=state.lang;
    search.placeholder=UI[state.lang].search;
    search.setAttribute('aria-label',UI[state.lang].search);
    document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(UI[state.lang][key])el.textContent=UI[state.lang][key]});
    document.querySelectorAll('.lang').forEach(btn=>btn.classList.toggle('active',btn.dataset.lang===state.lang));
    if(!skipRender)renderCards();
    if(state.active){const e=byId.get(state.active);if(e&&activeDetail?.id===e.id)populateModal();else if(e)populateModalLoading(e)}
  }

  function runStartup(){
    renderCards();
    const loader=document.getElementById('startupLoader');
    document.body.classList.remove('startup-lock');
    if(loader){
      document.getElementById('startupPct').textContent='100%';
      document.getElementById('startupBar').style.transform='scaleX(1)';
      loader.classList.add('done');
      setTimeout(()=>loader.remove(),300);
    }
  }

  async function registerOfflineWorker(){
    if(!('serviceWorker' in navigator)||!window.isSecureContext)return null;
    try{return await navigator.serviceWorker.register('service-worker.js',{scope:'./'})}catch(err){console.warn('Service worker registration failed',err);return null}
  }
  function updateScrollGuide(){
    if(!catalogSection||!scrollThumb||!scrollTrack)return;
    const max=Math.max(0,catalogSection.scrollHeight-catalogSection.clientHeight);const ratio=max?catalogSection.scrollTop/max:0;
    const trackH=scrollTrack.clientHeight||1;const thumbH=scrollThumb.offsetHeight||52;const travel=Math.max(0,trackH-thumbH);
    scrollThumb.style.transform=`translateY(${(ratio*travel).toFixed(1)}px)`;if(scrollPercent)scrollPercent.textContent=`${Math.round(ratio*100)}%`;
    const guide=document.getElementById('scrollGuide');if(guide)guide.classList.toggle('inactive',max<2);
  }
  let scrollRaf=0;catalogSection?.addEventListener('scroll',()=>{if(scrollRaf)return;scrollRaf=requestAnimationFrame(()=>{scrollRaf=0;updateScrollGuide();})},{passive:true});
  window.addEventListener('resize',updateScrollGuide,{passive:true});
  let thumbDrag=null;
  scrollThumb?.addEventListener('pointerdown',e=>{e.preventDefault();thumbDrag={id:e.pointerId,startY:e.clientY,startTop:catalogSection.scrollTop};try{scrollThumb.setPointerCapture(e.pointerId)}catch(_){}});
  scrollThumb?.addEventListener('pointermove',e=>{if(!thumbDrag||thumbDrag.id!==e.pointerId)return;const max=Math.max(0,catalogSection.scrollHeight-catalogSection.clientHeight);const travel=Math.max(1,scrollTrack.clientHeight-scrollThumb.offsetHeight);catalogSection.scrollTop=thumbDrag.startTop+(e.clientY-thumbDrag.startY)*(max/travel)});
  const endThumb=e=>{if(thumbDrag&&thumbDrag.id===e.pointerId)thumbDrag=null};scrollThumb?.addEventListener('pointerup',endThumb);scrollThumb?.addEventListener('pointercancel',endThumb);
  scrollTrack?.addEventListener('pointerdown',e=>{if(e.target===scrollThumb||scrollThumb.contains(e.target))return;const rect=scrollTrack.getBoundingClientRect();const ratio=Math.max(0,Math.min(1,(e.clientY-rect.top)/rect.height));catalogSection.scrollTop=ratio*Math.max(0,catalogSection.scrollHeight-catalogSection.clientHeight)});

  if('serviceWorker' in navigator&&window.isSecureContext)registerOfflineWorker();

  let searchDebounce=0;
  search.addEventListener('focus',()=>{ensureSearchMetadata().catch(()=>{})});
  search.addEventListener('input',e=>{ state.query=e.target.value; if(!searchMetadataLoaded)ensureSearchMetadata().catch(()=>{}); clearTimeout(searchDebounce); searchDebounce=setTimeout(renderCards,45); });
  search.addEventListener('keydown',e=>{ if(e.key==='Enter'){ const first=matches()[0]; if(first){ e.preventDefault(); openEntry(first.id); } } });
  document.querySelectorAll('.lang').forEach(btn=>btn.addEventListener('click',ev=>{ ev.preventDefault(); state.lang=btn.dataset.lang; storageSet('orthodox-lang',state.lang); translate(); }));
  document.addEventListener('keydown',e=>{
    if(e.key==='/'&&document.activeElement!==search){ e.preventDefault(); search.focus(); return; }
    if(e.key==='Escape'&&modal.hasAttribute('open')){ closeModalSafe(); return; }
  });
  document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>{ if(t.disabled)return; state.tab=t.dataset.tab; populateModal(); }));
  document.getElementById('closeModal').addEventListener('click',closeModalSafe);
  modal.addEventListener('click',e=>{ if(e.target===modal) closeModalSafe(); });
  modal.addEventListener('cancel',e=>{ e.preventDefault(); closeModalSafe(); });

  document.body.classList.add('startup-lock');
  translate(true);
  runStartup();
})();
