(()=>{
  'use strict';
  const books=[{"en":"Genesis","el":"Γένεση","chapters":50,"enStart":0,"elStart":0},{"en":"Exodus","el":"Έξοδος","chapters":40,"enStart":50,"elStart":50},{"en":"Leviticus","el":"Λευιτικό","chapters":27,"enStart":90,"elStart":90},{"en":"Numbers","el":"Αριθμοί","chapters":36,"enStart":117,"elStart":117},{"en":"Deuteronomy","el":"Δευτερονόμιο","chapters":34,"enStart":153,"elStart":153},{"en":"Joshua","el":"Ιησούς Ναυή","chapters":24,"enStart":187,"elStart":187},{"en":"Judges","el":"Κριτές","chapters":21,"enStart":211,"elStart":211},{"en":"Ruth","el":"Ρούθ","chapters":4,"enStart":232,"elStart":232},{"en":"1 Samuel","el":"Βασιλειών Α'","chapters":31,"enStart":236,"elStart":236},{"en":"2 Samuel","el":"Βασιλειών Β'","chapters":24,"enStart":267,"elStart":267},{"en":"1 Kings","el":"Βασιλειών Γ'","chapters":22,"enStart":291,"elStart":291},{"en":"2 Kings","el":"Βασιλειών Δ'","chapters":25,"enStart":313,"elStart":313},{"en":"1 Chronicles","el":"Παραλειπομένων Α'","chapters":29,"enStart":338,"elStart":338},{"en":"2 Chronicles","el":"Παραλειπομένων Β'","chapters":36,"enStart":367,"elStart":367},{"en":"Ezra","el":"Έσδρας","chapters":10,"enStart":403,"elStart":403},{"en":"Nehemiah","el":"Νεεμίας","chapters":13,"enStart":413,"elStart":413},{"en":"Esther","el":"Εσθήρ","chapters":10,"enStart":426,"elStart":426},{"en":"Job","el":"Ιώβ","chapters":42,"enStart":436,"elStart":436},{"en":"Psalms","el":"Ψαλμοί","chapters":150,"enStart":478,"elStart":478},{"en":"Proverbs","el":"Παροιμίες","chapters":31,"enStart":628,"elStart":628},{"en":"Ecclesiastes","el":"Εκκλησιαστής","chapters":12,"enStart":659,"elStart":659},{"en":"Song of Solomon","el":"Άσμα των Ασμάτων","chapters":8,"enStart":671,"elStart":671},{"en":"Isaiah","el":"Ησαΐας","chapters":66,"enStart":679,"elStart":679},{"en":"Jeremiah","el":"Ιερεμίας","chapters":52,"enStart":745,"elStart":745},{"en":"Lamentations","el":"Θρήνοι","chapters":5,"enStart":797,"elStart":797},{"en":"Ezekiel","el":"Ιεζεκιήλ","chapters":48,"enStart":802,"elStart":802},{"en":"Daniel","el":"Δανιήλ","chapters":12,"enStart":850,"elStart":850},{"en":"Hosea","el":"Ωσηέ","chapters":14,"enStart":862,"elStart":862},{"en":"Joel","el":"Ιωήλ","chapters":3,"enStart":876,"elStart":876},{"en":"Amos","el":"Αμώς","chapters":9,"enStart":879,"elStart":879},{"en":"Obadiah","el":"Οβδίας","chapters":1,"enStart":888,"elStart":888},{"en":"Jonah","el":"Ιωνάς","chapters":4,"enStart":889,"elStart":889},{"en":"Micah","el":"Μιχαίας","chapters":7,"enStart":893,"elStart":893},{"en":"Nahum","el":"Ναούμ","chapters":3,"enStart":900,"elStart":900},{"en":"Habakkuk","el":"Αμβακούμ","chapters":3,"enStart":903,"elStart":903},{"en":"Zephaniah","el":"Σοφονίας","chapters":3,"enStart":906,"elStart":906},{"en":"Haggai","el":"Αγγαίος","chapters":2,"enStart":909,"elStart":909},{"en":"Zechariah","el":"Ζαχαρίας","chapters":14,"enStart":911,"elStart":911},{"en":"Malachi","el":"Μαλαχίας","chapters":4,"enStart":925,"elStart":925},{"en":"1 Esdras","el":"Α΄ Έσδρας","chapters":9,"enStart":929},{"en":"2 Esdras","el":"Β΄ Έσδρας","chapters":16,"enStart":938},{"en":"Tobit","el":"Τωβίτ","chapters":14,"enStart":954},{"en":"Judith","el":"Ιουδίθ","chapters":16,"enStart":968},{"en":"Additions to Esther","el":"Προσθήκες στην Εσθήρ","chapters":16,"enStart":984},{"en":"Wisdom","el":"Σοφία Σολομώντος","chapters":19,"enStart":1000},{"en":"Sirach","el":"Σοφία Σειράχ","chapters":51,"enStart":1019},{"en":"Baruch","el":"Βαρούχ","chapters":6,"enStart":1070},{"en":"Prayer of Azariah","el":"Προσευχή Αζαρία","chapters":1,"enStart":1076},{"en":"Susanna","el":"Σωσάννα","chapters":1,"enStart":1077},{"en":"Bel and the Dragon","el":"Βηλ και Δράκων","chapters":1,"enStart":1078},{"en":"Prayer of Manasses","el":"Προσευχή Μανασσή","chapters":1,"enStart":1079},{"en":"1 Maccabees","el":"Α΄ Μακκαβαίων","chapters":16,"enStart":1080},{"en":"2 Maccabees","el":"Β΄ Μακκαβαίων","chapters":15,"enStart":1096},{"en":"Matthew","el":"Κατά Ματθαίον","chapters":28,"enStart":1111,"elStart":929},{"en":"Mark","el":"Κατά Μάρκον","chapters":16,"enStart":1139,"elStart":957},{"en":"Luke","el":"Κατά Λουκάν","chapters":24,"enStart":1155,"elStart":973},{"en":"John","el":"Κατά Ιωάννην","chapters":21,"enStart":1179,"elStart":997},{"en":"Acts","el":"Πράξεις","chapters":28,"enStart":1200,"elStart":1018},{"en":"Romans","el":"Προς Ρωμαίους","chapters":16,"enStart":1228,"elStart":1046},{"en":"1 Corinthians","el":"Προς Κορινθίους Α'","chapters":16,"enStart":1244,"elStart":1062},{"en":"2 Corinthians","el":"Προς Κορινθίους Β'","chapters":13,"enStart":1260,"elStart":1078},{"en":"Galatians","el":"Προς Γαλάτας","chapters":6,"enStart":1273,"elStart":1091},{"en":"Ephesians","el":"Προς Εφεσίους","chapters":6,"enStart":1279,"elStart":1097},{"en":"Philippians","el":"Προς Φιλιππησίους","chapters":4,"enStart":1285,"elStart":1103},{"en":"Colossians","el":"Προς Κολοσσαείς","chapters":4,"enStart":1289,"elStart":1107},{"en":"1 Thessalonians","el":"Προς Θεσσαλονικείς Α'","chapters":5,"enStart":1293,"elStart":1111},{"en":"2 Thessalonians","el":"Προς Θεσσαλονικείς Β'","chapters":3,"enStart":1298,"elStart":1116},{"en":"1 Timothy","el":"Προς Τιμόθεον Α'","chapters":6,"enStart":1301,"elStart":1119},{"en":"2 Timothy","el":"Προς Τιμόθεον Β'","chapters":4,"enStart":1307,"elStart":1125},{"en":"Titus","el":"Προς Τίτον","chapters":3,"enStart":1311,"elStart":1129},{"en":"Philemon","el":"Προς Φιλήμονα","chapters":1,"enStart":1314,"elStart":1132},{"en":"Hebrews","el":"Προς Εβραίους","chapters":13,"enStart":1315,"elStart":1133},{"en":"James","el":"Ιάκωβος","chapters":5,"enStart":1328,"elStart":1146},{"en":"1 Peter","el":"Πέτρου Α'","chapters":5,"enStart":1333,"elStart":1151},{"en":"2 Peter","el":"Πέτρου Β'","chapters":3,"enStart":1338,"elStart":1156},{"en":"1 John","el":"Ιωάννου Α'","chapters":5,"enStart":1341,"elStart":1159},{"en":"2 John","el":"Ιωάννου Β'","chapters":1,"enStart":1346,"elStart":1164},{"en":"3 John","el":"Ιωάννου Γ'","chapters":1,"enStart":1347,"elStart":1165},{"en":"Jude","el":"Ιούδας","chapters":1,"enStart":1348,"elStart":1166},{"en":"Revelation","el":"Αποκάλυψη","chapters":22,"enStart":1349,"elStart":1167}];
  const $=id=>document.getElementById(id);
  const el=()=>document.documentElement.lang==='el';
  const tr=(en,gr)=>el()?gr:en;
  const title=i=>books[i][el()?'el':'en'];
  const edition=i=>el()&&books[i].elStart!=null?'el':'en';
  const reader=$('reader'), book=$('book'), chapter=$('chapter'), paper=$('paper');
  const library=new Map();
  let current=0,number=1,request=0;
  const element=(tag,text)=>{const x=document.createElement(tag);x.textContent=text;return x};
  function verses(i,c){
    const lang=edition(i), offset=books[i][lang+'Start']+c-1;
    const url='web/bible/'+lang+'-'+Math.floor(offset/80)+'.json';
    if(!library.has(url)){
      const controller=new AbortController();
      const timer=setTimeout(()=>controller.abort(),20000);
      const task=fetch(url,{signal:controller.signal}).then(r=>{
        if(!r.ok)throw Error('Chapter unavailable');
        return r.json();
      }).then(data=>{
        if(!data[offset%80])throw Error('Missing chapter');
        return data;
      }).catch(e=>{library.delete(url);throw e}).finally(()=>clearTimeout(timer));
      library.set(url,task);
      if(library.size>4)library.delete(library.keys().next().value);
    }
    return library.get(url).then(data=>data[offset%80]);
  }
  function line(n,text){
    const p=element('p','');
    p.append(element('sup',n+' '),document.createTextNode(text));
    return p;
  }
  async function show(i,c,v=0,end=v){
    const token=++request;
    current=i;number=c;
    book.value=String(i);
    chapter.replaceChildren();
    for(let n=1;n<=books[i].chapters;n++)chapter.add(new Option(tr('Chapter ','Κεφάλαιο ')+n,n));
    chapter.value=String(c);
    $('previous').disabled=i===0&&c===1;
    $('next').disabled=i===books.length-1&&c===books[i].chapters;
    $('version').textContent=edition(i)==='el'?'Νεόφυτος Βάμβας · 1850':tr('King James Version with Apocrypha · 1769','King James Version · Το βιβλίο διατίθεται στα αγγλικά');
    paper.lang=edition(i);
    paper.textContent=tr('Loading…','Φόρτωση…');
    paper.scrollTop=0;
    try{
      const data=await verses(i,c);
      if(token!==request)return;
      paper.replaceChildren(element('h2',title(i)+' '+c));
      let highlight;
      for(const [n,text] of Object.entries(data)){
        const p=line(n,text);
        if(v&&+n>=v&&+n<=end){p.className='highlight';highlight??=p}
        paper.append(p);
      }
      if(highlight)highlight.scrollIntoView({block:'center'});
      try{localStorage.setItem('bible-position',JSON.stringify([i,c]))}catch(_){}
    }catch(_){
      if(token!==request)return;
      const retry=element('button',tr('Try again','Δοκιμάστε ξανά'));
      retry.onclick=()=>show(i,c,v,end);
      paper.replaceChildren(element('p',tr('Could not load this chapter.','Το κεφάλαιο δεν φορτώθηκε.')),retry);
    }
  }
  function open(i,c,v,end){
    if(i==null){
      try{[i,c]=JSON.parse(localStorage.getItem('bible-position'))}catch(_){}
    }
    if(!Number.isInteger(i)||!books[i]||!Number.isInteger(c)||c<1||c>books[i].chapters){i=0;c=1}
    $('readerTitle').textContent=tr('Holy Bible','Αγία Γραφή');
    book.setAttribute('aria-label',tr('Book','Βιβλίο'));
    chapter.setAttribute('aria-label',tr('Chapter','Κεφάλαιο'));
    $('readerClose').setAttribute('aria-label',tr('Close','Κλείσιμο'));
    $('previous').textContent=tr('← Previous','← Προηγούμενο');
    $('next').textContent=tr('Next →','Επόμενο →');
    book.replaceChildren();
    books.forEach((b,j)=>{
      const group=j===0||j===39||j===53;
      if(group){
        const g=document.createElement('optgroup');
        g.label=j===0?tr('Old Testament','Παλαιά Διαθήκη'):j===39?tr('Apocrypha','Πρόσθετα βιβλία · EN'):tr('New Testament','Καινή Διαθήκη');
        book.append(g);
      }
      book.lastElementChild.append(new Option(title(j),j));
    });
    if(!reader.open)reader.showModal();
    show(i,c,v,end);
  }
  book.onchange=()=>show(+book.value,1);
  chapter.onchange=()=>show(current,+chapter.value);
  $('readerClose').onclick=()=>reader.close();
  reader.addEventListener('close',()=>{request++});
  $('next').onclick=()=>number<books[current].chapters?show(current,number+1):show(current+1,1);
  $('previous').onclick=()=>number>1?show(current,number-1):show(current-1,books[current-1].chapters);

  const names=new Map(books.map((b,i)=>[b.en.toLowerCase(),i]));
  for(const [alias,name] of Object.entries({'psalm':'Psalms','prayer of manasseh':'Prayer of Manasses','song of the three holy youths':'Prayer of Azariah','song of songs':'Song of Solomon','susanna / greek daniel':'Susanna','gospels':'Matthew','new testament':'Matthew'}))names.set(alias,names.get(name.toLowerCase()));
  function parse(ref){
    ref=String(ref||'').replace(/ \/ \d Kingdoms/g,'').replace(/.*\/ Psalm (\d+) \(Masoretic[^)]*\)/g,'Psalm $1')
      .replace(/ \(Septuagint\/LXX\)/g,'').replace(/Psalm \d+\/(\d+)/g,'Psalm $1')
      .replace('Daniel 13 / Susanna','Susanna').replace('1–2 Samuel','1 Samuel; 2 Samuel')
      .replace('1–2 Kings','1 Kings; 2 Kings')
      .replace(/(\d+):(\d+)[–-](\d+):(\d+)/g,'$1:$2; $3:1–$4')
      .replace(/\b(3 John|2 John|Jude|Philemon|Obadiah) (\d+)(?![\d:])/g,'$1 1:$2');
    const result=[];
    let i;
    for(let piece of String(ref||'').split(/[;,]/)){
      piece=piece.trim().replace(/^cf\.\s*/i,'').replace(/^(1)[–-]2 /,'1 ').replace(/^Exodus–\w+/,'Exodus');
      const match=piece.match(/^(.*?)(?:\s*\b(\d+)(?:\s*:\s*(\d+))?(?:[–-](\d+))?)?$/);
      if(!match||!piece)continue;
      let [,name,chapter,verse,end]=match;
      name=name.trim().toLowerCase();
      if(name)i=names.get(name);
      if(i==null)continue;
      const c=Number(chapter||1),v=Number(verse||0);
      if(!books[i]||c<1||c>books[i].chapters)continue;
      if(result.some(r=>r.i===i&&r.c===c&&r.v===v))continue;
      result.push({i,c,v,end:v?Number(end||v):0,through:!v&&end?Math.min(+end,books[i].chapters):c});
    }
    return result;
  }
  function references(body,e,story=false){
    const extra={
      'jesus-christ':'Matthew 1; Mark 1; Luke 2; John 1; John 18–21',
      'malchus':'John 18:1–11; Luke 22:47–53; John 18:25–27',
      'moses':'Exodus 2–4; Exodus 12–14; Exodus 19–20; Deuteronomy 34',
      'aaron':'Exodus 4:10–17; Exodus 28; Exodus 32; Numbers 20',
      'naomi':'Ruth 1–4','tobias':'Tobit 5–12','sarah-tobit':'Tobit 3; Tobit 6–8',
      'mordecai':'Esther 2–4; Esther 6–10'
    };
    const refs=parse(extra[e.id]||e.scripture);
    if(!refs.length)return;
    const section=element('section','');
    section.className='profile-section passages';
    section.append(element('h3',tr('Read the biblical account','Διαβάστε τη βιβλική αφήγηση')));
    for(const {i,c,v,end,through} of refs){
      const label=title(i)+' '+c+(v?':'+v+(end>v?'–'+end:''):through>c?'–'+through:'');
      const btn=element('button',label+' ↗');
      btn.type='button';btn.onclick=()=>open(i,c,v,end);
      section.append(btn);
      if(!v||end>=v){
        const block=document.createElement('details');
        block.append(element('summary',v?tr('Read verses here','Διαβάστε τους στίχους εδώ'):tr('Read chapter here','Διαβάστε το κεφάλαιο εδώ')));
        const expand=async()=>{
          if(!block.open||block.dataset.ready)return;
          const quote=element('div','…');
          block.append(quote);block.dataset.ready='loading';
          try{
            const data=await verses(i,c);
            quote.lang=edition(i);quote.replaceChildren();
            for(const [n,text] of Object.entries(data))if(!v||(+n>=v&&+n<=end))quote.append(line(n,text));
            if(!quote.childElementCount)throw Error('Different numbering');
            quote.append(element('small',edition(i)==='el'?'Νεόφυτος Βάμβας · 1850':'King James Version · 1769'));
            block.dataset.ready='yes';
          }catch(_){
            quote.textContent=tr('Open the chapter above to check the passage.','Ανοίξτε το κεφάλαιο για να ελέγξετε το χωρίο.');
            block.ontoggle=()=>{if(!block.open){quote.remove();block.dataset.ready='';block.ontoggle=expand}};
          }
        };
        block.ontoggle=expand;section.append(block);
      }
    }
    body.append(section);
  }
  window.Bible={open,references};
})();
