'use strict';
(() => {
  const tema1 = window.LenguaContent;
  const tema2 = window.LenguaTema2;
  const games = [...tema1.games, ...tema2.games];
  const dictations = [...tema1.dictations, ...tema2.dictations];
  const {workshops} = tema2;
  const activities = [...games, ...dictations, ...workshops];
  const questionId = (game,question) => JSON.stringify([game.id,question.prompt,question.word,question.display,question.answer]);
  const questionBank = new Map(games.flatMap(game => game.questions.map(question => {
    const id = questionId(game,question);
    return [id,{id,game,question}];
  })));
  const app = document.getElementById('app');
  const hero = document.getElementById('catalogue-hero').innerHTML;
  const key = 'lengua-tercero-octubre-2026-v1';
  const filters = {'todos': 'Todos', 'tema-1': 'Tema 1', 'tema-2': 'Tema 2'};
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const shuffle = items => {const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  function readStore(){try{return JSON.parse(localStorage.getItem(key))||{};}catch{return {};}}
  function writeStore(value){try{localStorage.setItem(key,JSON.stringify(value));}catch{/* El juego sigue funcionando si el navegador no permite guardar. */}}
  function readLocal(name){try{return localStorage.getItem(`${key}-${name}`)||'';}catch{return '';}}
  function writeLocal(name,value){try{localStorage.setItem(`${key}-${name}`,value);}catch{/* La actividad funciona sin almacenamiento. */}}
  function loadPending() {
    try {
      const ids = JSON.parse(readLocal('fallos'));
      return new Set(Array.isArray(ids) ? ids.filter(id => questionBank.has(id)) : []);
    } catch {
      return new Set();
    }
  }
  let pending = loadPending();
  let saved=readStore(), session=null, stopAudio=()=>{};
  let filter=readLocal('filtro');
  if(!Object.hasOwn(filters,filter))filter='todos';
  let onMenu=false;
  function save(id, score, total){
    const old=saved[id];
    const percent=score===null?null:Math.round(score/total*100);
    saved[id]={done:true,best:percent===null?(old?.best??null):Math.max(old?.best??0,percent),date:new Date().toISOString()};
    writeStore(saved);
  }
  function render(html){app.innerHTML=html;}
  function bind(id,fn){document.getElementById(id)?.addEventListener('click',fn);}
  function focus(id){document.getElementById(id)?.focus();}
  const button=(id,text,extra='')=>`<button type="button" class="button ${extra}" id="${id}">${text}</button>`;
  const catalogue = () => `#${filter}`;
  const themeBadge = g => `<span class="theme-badge theme-${g.theme}">Tema ${g.theme}</span>`;
  const matchesFilter = g => filter === 'todos' || filter === `tema-${g.theme}`;
  const pendingItems = gameId => [...pending].map(id => questionBank.get(id))
    .filter(({game}) => gameId ? game.id === gameId : matchesFilter(game));
  const reviewLink = (gameId = '') => `#repasar-fallos${gameId ? `/${gameId}` : ''}`;
  const challengeCount = count => `${count} ${count === 1 ? 'reto pendiente' : 'retos pendientes'}`;
  const pauseStory = () => document.getElementById('story-audio')?.pause();

  function card(activity, description) {
    const result = saved[activity.id];
    const progress = result?.done
      ? result.best === null ? '✓ Revisado' : `★ Mejor: ${(result.best / 10).toLocaleString('es-ES')}/10`
      : description;
    return `<a class="card theme-${activity.theme}" href="#${activity.id}">
      <div class="card-top"><span class="card-icon" aria-hidden="true">${activity.icon}</span>${themeBadge(activity)}</div>
      <h3>${esc(activity.title)}</h3><p>${esc(activity.desc)}</p>
      <div class="card-foot"><span>${esc(activity.skill || 'Escucha y escribe')}</span><span class="${result?.done ? 'saved' : ''}">${progress}</span></div>
    </a>`;
  }

  function menu() {
    const visibleGames = games.filter(matchesFilter);
    const visibleDictations = dictations.filter(matchesFilter);
    const visibleWorkshops = workshops.filter(matchesFilter);
    const visible = activities.filter(matchesFilter);
    const complete = visible.filter(activity => saved[activity.id]?.done).length;
    const mistakes = pendingItems().length;
    render(`${hero}
    <div class="catalogue-controls">
      <nav class="theme-filters" aria-label="Filtrar actividades por tema">${Object.entries(filters).map(([id,label]) =>
        `<a id="filter-${id}" class="theme-filter ${id}" href="#${id}"${filter === id ? ' aria-current="true"' : ''}>${label}</a>`).join('')}
      </nav>
      <p class="catalogue-progress" role="status"><strong>⭐ Tu mochila de logros</strong><span>${complete} de ${visible.length} actividades completadas</span></p>
    </div>
    ${mistakes ? `<aside class="summary-strip pending-review" aria-label="Repaso de Lengua">
      <strong>${challengeCount(mistakes)}</strong>
      <a class="button gold" href="${reviewLink()}">Repasar mis fallos →</a></aside>` : ''}
    <section aria-labelledby="practice-title"><div class="section-heading"><h2 id="practice-title">Elige un juego</h2><p>${visibleGames.length} juegos · Sin cronómetro</p></div>
      <div class="cards">${visibleGames.map(g => card(g, `${g.questions.length} retos`)).join('')}</div></section>
    <section aria-labelledby="dictation-title"><div class="section-heading"><h2 id="dictation-title">Dictados</h2><p>Escucha trocitos cortos y escribe en tu cuaderno.</p></div>
      <div class="cards">${visibleDictations.map(d => card(d, '4 frases')).join('')}</div></section>
    ${visibleWorkshops.length ? `<section aria-labelledby="workshop-title"><div class="section-heading"><h2 id="workshop-title">Talleres para hablar y escribir</h2><p>Con ideas, un modelo y una lista de revisión.</p></div>
      <div class="cards">${visibleWorkshops.map(w => card(w, 'A tu ritmo')).join('')}</div></section>` : ''}
    <details class="help-panel"><summary>Para la familia</summary>
      <p>Los juegos explican cada respuesta. «Repasar mis fallos» reúne los retos pendientes para volver a intentarlos. En los talleres podéis usar el cuaderno o escribir en pantalla y revisar con el ejemplo.</p>
      <p>En los dictados podéis repetir cada fragmento. Si escribís en pantalla, la corrección permite escuchar los fragmentos con errores. Los logros, los retos pendientes y los borradores se guardan en este navegador cuando está permitido.</p>
    </details>`);
  }

  function frame(g,inside) {
    const reviewing = session?.review;
    const topic = `${themeBadge(g)} <span>${esc(reviewing ? g.title : g.skill || 'Escucha y escribe')}</span>`;
    const title = reviewing ? '↻ Repasar mis fallos' : `${g.icon} ${esc(g.title)}`;
    return `<div class="activity theme-${g.theme}"><a class="back" href="${catalogue()}">← Volver a las actividades</a>
      <div class="game-head"><div><p class="activity-meta">${topic}</p><h1 id="activity-title" tabindex="-1">${title}</h1></div>
      ${session ? `<div class="score" aria-label="Aciertos">⭐ ${session.score} / ${session.items.length}</div>` : ''}</div>
      <section class="board">${inside}</section></div>`;
  }
  function startRound(items,review=null) {
    session = {items:shuffle(items), review, index:0, score:0, answers:[], contextOpen:new Map()};
    question();
  }
  function startGame(g) {
    startRound(g.questions.map(q => questionBank.get(questionId(g,q))));
  }
  function startReview(gameId) {
    const items = pendingItems(gameId);
    if (!items.length) return false;
    startRound(items,{gameId});
    return true;
  }

  function readingContext(context, open) {
    if (!context) return '';
    const audio = context.audio ? `<div class="story-listen"><label for="story-audio">🎧 Escucha el cuento</label>
      <audio id="story-audio" controls preload="metadata" src="assets/audio/${esc(context.audio)}" aria-label="Audio de ${esc(context.title)}"></audio></div>` : '';
    return `<div class="reading-context">${audio}
      <details id="reading-text"${open ? ' open' : ''}><summary>${context.audio ? 'Leer el cuento' : esc(context.title)}</summary>
        ${context.paragraphs.map((p, i) => `<p class="context-passage">${context.numbered ? `<strong>Copla ${i + 1}</strong><br>` : ''}${esc(p)}</p>`).join('')}
        ${context.links ? `<ul class="source-links">${context.links.map(([label,url]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} <span class="visually-hidden">(se abre en otra pestaña)</span>↗</a></li>`).join('')}</ul>` : ''}
      </details></div>`;
  }

  function poetryDefinitions(poetry) {
    if (!poetry) return '';
    return `<details class="reading-context poetry-definitions"><summary>Poema, verso y estrofa</summary>
      <dl>${poetry.terms.map(([term,definition]) => `<dt>${esc(term)}</dt><dd>${esc(definition)}</dd>`).join('')}</dl>
      <figure><figcaption>Un poema de cuatro versos y dos estrofas</figcaption>
        ${poetry.example.map(stanza => `<p class="context-passage">${esc(stanza)}</p>`).join('')}
      </figure></details>`;
  }

  function question(){
    const s=session,{game:g,question:q}=s.items[s.index];s.selection=null;s.locked=false;s.cuts=new Set();s.pieces=[];
    const total=s.items.length;
    const progress=`<div class="progress-label"><span>Reto ${s.index+1} de ${total}</span><span>¡Tú puedes!</span></div><div class="progress" role="progressbar" aria-label="Progreso" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${s.index}"><div style="width:${s.index/total*100}%"></div></div>`;
    let task='';
    if(g.type==='split'){
      task=`<div class="word">${esc(q.word)}</div><p class="hint">Toca los huecos para poner o quitar guiones.</p><div class="syllable-builder" aria-label="Separar ${esc(q.word)} en sílabas">${[...q.word].map((c,i)=>`<span class="syllable-part">${esc(c)}</span>${i<q.word.length-1?`<button type="button" class="cut" data-cut="${i+1}" aria-pressed="false" aria-label="Separar después de ${esc(q.word.slice(0,i+1))}">·</button>`:''}`).join('')}</div><p class="hint" id="split-preview" aria-live="polite">${esc(q.word)}</p>`;
    }else if(g.type==='build'||g.type==='order'){
      const ordering=g.type==='order';
      task=`<p class="hint">${ordering?'Toca las tarjetas en el orden que quieras probar.':'Elige dos piezas en orden. También puedes arrastrarlas.'}</p><div class="assembled" id="assembly" aria-label="${ordering?'Tu orden':'Palabra construida'}" aria-live="polite" tabindex="0">${emptyAssembly(g)}</div><div class="tiles" id="bank">${shuffle(q.options).map(v=>`<button type="button" class="tile" draggable="true" data-piece="${esc(v)}">${esc(v)}</button>`).join('')}</div><div class="check-row">${button('undo','↶ Quitar la última tarjeta','secondary')}</div>`;
    }else if(g.type==='text'){
      task=`<p class="question typed-display">${esc(q.display)}</p><label class="typed-answer" for="text-answer">Tu respuesta
        <input id="text-answer" type="text" spellcheck="false" autocorrect="off" autocapitalize="off" autocomplete="off" maxlength="30"></label>`;
    }else{
      task=`${q.icon?`<div class="big-icon" aria-hidden="true">${q.icon}</div>`:''}${q.display?`<div class="word">${esc(q.display)}</div>`:''}${q.hint?`<p class="hint">${esc(q.hint)}</p>`:''}<div class="choices">${shuffle(q.options).map((opt,i)=>`<button type="button" class="choice" data-option="${esc(opt)}" aria-pressed="false">${esc(opt)}</button>`).join('')}</div>`;
    }
    const readingOpen=s.contextOpen.get(g.id) ?? !g.context?.audio;
    render(frame(g,`${progress}<p class="rule">💡 ${esc(g.rule)}</p><h2 class="question" id="question-heading" tabindex="-1">${esc(q.prompt)}</h2>${poetryDefinitions(g.poetry)}${readingContext(g.context,readingOpen)}${task}<div id="feedback" role="status" aria-live="polite"></div><div class="check-row">${button('check','Comprobar ✓')}${button('next','Siguiente →','gold')}</div>`));
    const reading=document.getElementById('reading-text');
    reading?.addEventListener('toggle',()=>{s.contextOpen.set(g.id,reading.open);});
    document.getElementById('next').hidden=true;
    if(g.type==='split'){
      document.querySelectorAll('[data-cut]').forEach(el=>el.addEventListener('click',()=>{if(s.locked)return;const n=Number(el.dataset.cut);s.cuts.has(n)?s.cuts.delete(n):s.cuts.add(n);el.setAttribute('aria-pressed',s.cuts.has(n));el.textContent=s.cuts.has(n)?'−':'·';document.getElementById('split-preview').textContent=splitAnswer(q.word,s.cuts);}));
    }else if(g.type==='build'||g.type==='order'){
      document.querySelectorAll('[data-piece]').forEach(el=>{
        el.addEventListener('click',()=>addPiece(el.dataset.piece));
        el.addEventListener('dragstart',ev=>{if(s.locked){ev.preventDefault();return;}ev.dataTransfer.setData('text/plain',el.dataset.piece);ev.dataTransfer.effectAllowed='copy';});
      });
      const zone=document.getElementById('assembly');zone.addEventListener('dragover',ev=>ev.preventDefault());zone.addEventListener('drop',ev=>{ev.preventDefault();addPiece(ev.dataTransfer.getData('text/plain'));});
      bind('undo',()=>{if(!s.locked){s.pieces.pop();updatePieces();}});
    }else if(g.type==='text'){
      document.getElementById('text-answer').addEventListener('keydown',ev=>{
        if(ev.key==='Enter'&&!ev.isComposing){ev.preventDefault();check();}
      });
    }else{
      document.querySelectorAll('[data-option]').forEach(el=>el.addEventListener('click',()=>{if(s.locked)return;s.selection=el.dataset.option;document.querySelectorAll('[data-option]').forEach(b=>{const yes=b===el;b.classList.toggle('selected',yes);b.setAttribute('aria-pressed',yes);});}));
    }
    bind('check',check);bind('next',next);focus('question-heading');
  }
  function splitAnswer(word,cuts){return [...word].map((c,i)=>c+(cuts.has(i+1)?'-':'')).join('');}
  const pieceCount = (g,q) => g.type==='order' ? q.options.length : q.parts.length;
  const emptyAssembly = g => `<span class="muted">${g.type==='order'?'Aquí aparece tu orden':'Aquí van tus dos piezas'}</span>`;
  function addPiece(value){const s=session,{game:g,question:q}=s.items[s.index];if(s.locked||s.pieces.length>=pieceCount(g,q)||!q.options.includes(value)||s.pieces.includes(value))return;s.pieces.push(value);updatePieces();}
  function updatePieces(){
    const s=session,{game:g}=s.items[s.index],symbol=g.type==='order'?'→':'+';
    document.getElementById('assembly').innerHTML=s.pieces.length?s.pieces.map(p=>`<span class="tile">${esc(p)}</span>`).join(`<span aria-hidden="true">${symbol}</span>`):emptyAssembly(g);
    document.querySelectorAll('[data-piece]').forEach(b=>{b.disabled=s.pieces.includes(b.dataset.piece);});
  }
  function check(){
    const s=session;if(!s||s.locked)return;const {id,game:g,question:q}=s.items[s.index];
    let answer=s.selection;
    if(g.type==='split')answer=splitAnswer(q.word,s.cuts);
    if(g.type==='text')answer=document.getElementById('text-answer').value.trim().normalize('NFC')||null;
    if(g.type==='build')answer=s.pieces.length===q.parts.length&&s.pieces.every((p,i)=>p===q.parts[i])?q.answer:s.pieces.join('');
    if(g.type==='order')answer=s.pieces.join(', ');
    const assembling=g.type==='build'||g.type==='order';
    if((assembling&&s.pieces.length!==pieceCount(g,q))||answer===null){
      const message=assembling?'Coloca todas las tarjetas necesarias.':g.type==='text'?'Escribe tu respuesta antes de comprobar.':'Elige tu respuesta antes de comprobar.';
      document.getElementById('feedback').innerHTML=`<p class="toast">${message}</p>`;
      return;
    }
    s.locked=true;const ok=(g.type==='text'?answer.toLocaleLowerCase('es'):answer)===q.answer;if(ok)s.score++;
    if (ok) pending.delete(id);
    else {
      pending.add(id);
      s.answers.push({prompt:q.word||q.display||q.prompt,answer,explanation:q.explanation});
    }
    writeLocal('fallos',JSON.stringify([...pending]));
    document.querySelectorAll('.choice,.cut,#bank .tile,#undo,#text-answer').forEach(b=>{b.disabled=true;if(b.dataset.option===q.answer)b.classList.add('correct');else if(b.dataset.option===answer)b.classList.add('wrong');});
    const fb=document.getElementById('feedback');fb.className=`feedback ${ok?'good':'again'}`;fb.innerHTML=`<strong>${ok?'🌟 ¡Muy bien!':'🌱 Vamos a aprenderlo.'}</strong>${esc(q.explanation).replace(/\n/g,'<br>')}`;
    document.getElementById('check').hidden=true;const n=document.getElementById('next');n.hidden=false;n.textContent=s.index===s.items.length-1?(s.review?'Ver mi repaso →':'Ver mi podio 🏆'):'Siguiente →';document.querySelector('.score').textContent=`⭐ ${s.score} / ${s.items.length}`;focus('next');
  }
  function next() {
    const s = session;
    if (!s?.locked) return;
    pauseStory();
    s.index++;
    if (s.index === s.items.length) finish(s.items.at(-1).game);
    else if (s.index % 4 === 0) checkpoint(s.items[s.index - 1].game);
    else question();
  }

  function checkpoint(g){const s=session;render(frame(g,`<div class="checkpoint"><div class="big-icon" aria-hidden="true">🌟</div><h2>¡Cuatro pasos más!</h2><p>Ya has resuelto ${s.index} retos. Respira, estira los dedos<br>y seguimos cuando tú quieras.</p>${button('continue','¡Sigo la aventura! →','gold')}</div>`));bind('continue',question);focus('continue');}

  function finish(g) {
    const s = session, total = s.items.length;
    const activitiesLink = `<a class="button secondary" href="${catalogue()}">Ver las actividades</a>`;
    if (s.review) {
      const remaining = pendingItems(s.review.gameId).length;
      render(frame(g,`<div class="result"><div class="trophy" aria-hidden="true">🌟</div>
        <h2 id="game-result" tabindex="-1">¡Repaso completado!</h2><div class="grade">${s.score} / ${total}</div>
        <p>${remaining ? `Te ${remaining === 1 ? 'queda' : 'quedan'} ${challengeCount(remaining)}.` : '¡Has acertado todos los retos pendientes!'}</p>
        <div class="check-row">${remaining ? button('review-again','Volver a intentar los pendientes →','gold') : ''}${activitiesLink}</div></div>`));
      bind('review-again',() => startReview(s.review.gameId));
    } else {
      save(g.id,s.score,total);
      const grade = (s.score/total*10).toLocaleString('es-ES',{maximumFractionDigits:1});
      const themeGames = games.filter(item => item.theme === g.theme);
      const nextGame = themeGames[themeGames.indexOf(g)+1];
      const nextDictation = dictations.find(d => d.theme === g.theme);
      render(frame(g,`<div class="result"><div class="trophy" aria-hidden="true">🏆</div>
        <h2 id="game-result" tabindex="-1">¡Aventura completada!</h2><div class="grade">${grade}<span style="font-size:1.2rem"> / 10</span></div>
        <p>${s.score} de ${total} respuestas correctas.<br>${s.answers.length ? 'Cada error te enseña algo nuevo. ¡Seguimos aprendiendo!' : '¡Un gran trabajo! Has cuidado cada palabra.'}</p>
        <div class="podium" aria-hidden="true"><div class="silver">Esfuerzo</div><div class="gold">⭐<br>¡Tú!</div><div class="bronze">Práctica</div></div>
        <div class="check-row">${s.answers.length ? `<a class="button gold" href="${reviewLink(g.id)}">Repasar mis fallos →</a>` : ''}
          ${button('retry','↻ Volver a jugar','secondary')}${activitiesLink}
          ${nextGame ? `<a class="button" href="#${nextGame.id}">Próximo reto →</a>` : `<a class="button" href="#${nextDictation.id}">Probar un dictado →</a>`}</div>
        ${s.answers.length ? `<details class="review"><summary>Ver las explicaciones</summary><ul>${s.answers.map(a=>`<li><strong>${esc(a.prompt)}</strong><br>Tu respuesta: ${esc(a.answer)}.<br>${esc(a.explanation)}</li>`).join('')}</ul></details>` : ''}</div>`));
      bind('retry',() => startGame(g));
    }
    focus('game-result');
  }

  function tokenizeWords(text){return text.normalize('NFC').match(/[\p{L}\p{N}]+/gu)||[];}

  /* La comparación alinea palabras: una omisión no desplaza el resto del dictado.
     Se conservan las tildes y la ñ; mayúsculas y puntuación se revisan aparte. */
  function compareWords(expected,actual){
    const a=tokenizeWords(expected),b=tokenizeWords(actual),dp=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));
    for(let i=0;i<=a.length;i++)dp[i][0]=i;for(let j=0;j<=b.length;j++)dp[0][j]=j;
    const equal=(x,y)=>x.toLocaleLowerCase('es')===y.toLocaleLowerCase('es');
    for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)dp[i][j]=Math.min(dp[i-1][j]+1,dp[i][j-1]+1,dp[i-1][j-1]+(equal(a[i-1],b[j-1])?0:1));
    let i=a.length,j=b.length,rows=[];
    while(i||j){if(i&&j&&dp[i][j]===dp[i-1][j-1]+(equal(a[i-1],b[j-1])?0:1)){rows.push({expected:a[i-1],actual:b[j-1],ok:equal(a[i-1],b[j-1])});i--;j--;}else if(i&&dp[i][j]===dp[i-1][j]+1){rows.push({expected:a[i-1],actual:'(falta)',ok:false});i--;}else{rows.push({expected:'',actual:b[j-1],ok:false});j--;}}
    return {rows:rows.reverse(),correct:rows.filter(r=>r.ok).length,total:a.length,extra:rows.filter(r=>!r.expected).length};
  }

  function missedDictationChunks(chunks,rows) {
    const chunkByWord = chunks.flatMap((chunk,i) => tokenizeWords(chunk).map(() => i));
    const missed = new Set();
    let position = 0;
    for (const row of rows) {
      if (!row.ok) missed.add(chunkByWord[Math.min(position,chunkByWord.length-1)]);
      if (row.expected) position++;
    }
    return [...missed];
  }

  function dictationReview(chunks) {
    if (!chunks.length) return '';
    return `<section class="reading-context dictation-review" aria-labelledby="dictation-review-title">
      <h3 id="dictation-review-title">Repasa los trocitos con fallos</h3><p>Escucha estos trocitos, corrige tu escrito y vuelve a comprobarlo.</p>
      <div class="audio-actions">${chunks.map(i => `<button class="button secondary" type="button" data-review-audio="${i}" aria-pressed="false">Trocito ${i+1}</button>`).join('')}</div>
      <audio id="dictation-review-audio" controls hidden></audio><p id="dictation-review-status" role="status"></p>
    </section>`;
  }

  function startDictation(d){
    session=null;let index=0,started=false,finished=false,busy=false,paused=false,whole=false,token=0,timer=null,audio=null,failed=false;
    render(frame(d,`<p class="rule">Prepara tu lápiz y tu cuaderno. Escucha trocitos de 2 a 4 palabras, escribe y sigue cuando estés listo. ${d.theme===2?'Cuando la voz diga «coma» o «punto», escribe el signo correspondiente.':'Cuando la voz diga «punto», escribe el signo correspondiente.'}</p><div class="dictation-tools"><label class="field">¿A qué ritmo vamos?<select id="pace"><option value="manual">A mi ritmo · yo pulso para seguir</option><option value="12000">Muy despacio · pausa de 12 segundos</option><option value="18000">Todavía más despacio · pausa de 18 segundos</option></select></label><label class="field">¿Dónde escribes?<select id="write-mode"><option value="paper">En mi cuaderno, con lápiz</option><option value="screen">Aquí, con el teclado</option></select></label></div><div class="listen-box"><div class="listen-icon" aria-hidden="true">🎧</div><p class="listen-status" id="audio-status" role="status" aria-live="polite">¡Preparado! Son ${d.sentences.length} frases cortas.<br>Pulsa para escuchar el primer trocito.</p><div class="audio-actions">${button('play','▶ Empezar despacio')}${button('pause','⏸ Pausar','secondary')}${button('repeat','↻ Repetir trocito','secondary')}</div><div class="audio-actions">${button('previous','← Trocito anterior','secondary')}${button('advance','Ya lo he escrito →','gold')}</div><div class="check-row">${button('whole','🔊 Escuchar todo el dictado','secondary')}${button('restart','Volver al principio','secondary')}</div></div><div class="writing"><div id="paper-note"><p>✏️ Escribe en tu cuaderno. No hace falta ir deprisa: fíjate en los espacios, las mayúsculas y los signos de puntuación.</p></div><div id="screen-writing" hidden><label for="draft">Mi dictado</label><p>Escribe lo que escuchas. Aquí no hay corrector de ortografía.</p><textarea id="draft" spellcheck="false" autocorrect="off" autocapitalize="off" autocomplete="off" placeholder="Empieza aquí cuando escuches la voz…"></textarea></div></div><div class="check-row">${button('reveal','He terminado: revisar mi dictado ✓','gold')}</div><div id="correction" aria-live="polite"></div>`));
    const status=document.getElementById('audio-status'),pace=document.getElementById('pace'),mode=document.getElementById('write-mode'),draft=document.getElementById('draft'),correction=document.getElementById('correction');
    try{draft.value=localStorage.getItem(key+'-draft-'+d.id)||'';}catch{}
    draft.addEventListener('input',()=>{try{localStorage.setItem(key+'-draft-'+d.id,draft.value);}catch{}});
    const pauseReview = () => document.getElementById('dictation-review-audio')?.pause();
    function cancel(){token++;clearTimeout(timer);timer=null;if(audio){audio.pause();audio.onended=null;audio.onerror=null;audio=null;}pauseReview();busy=false;whole=false;}
    stopAudio=cancel;
    function update(){
      document.getElementById('pause').disabled=!busy;
      document.getElementById('repeat').disabled=!started||whole;
      document.getElementById('previous').disabled=!started||index===0||whole;
      document.getElementById('advance').disabled=!started||finished||whole;
      document.getElementById('play').disabled=busy;
      document.getElementById('play').textContent=finished?'↻ Volver a dictar':paused?'▶ Continuar':started?'▶ Escuchar trocito':'▶ Empezar despacio';
    }
    function playFile(src,mine,done){
      audio=new Audio(src);audio.onended=()=>{if(mine===token){audio=null;done();}};
      const error=()=>{if(mine!==token)return;cancel();failed=true;paused=true;status.textContent='No se ha podido reproducir el audio. Comprueba el volumen y pulsa Continuar para intentarlo otra vez.';update();};
      audio.onerror=error;audio.play().catch(error);
    }
    function readChunk(){
      cancel();if(finished){index=0;finished=false;}started=true;paused=false;failed=false;busy=true;const mine=token;
      status.textContent=`Escucha el trocito ${index+1} de ${d.chunks.length}. Se repetirá una vez.`;update();
      const file=`assets/audio/${d.id}-${index}.wav`;
      playFile(file,mine,()=>{timer=setTimeout(()=>{if(mine!==token)return;status.textContent=`Otra vez el trocito ${index+1}.`;playFile(file,mine,afterRepeated);},1700);});
      function afterRepeated(){
        if(mine!==token)return;
        if(pace.value==='manual'){
          busy=false;status.textContent=`Trocito ${index+1} de ${d.chunks.length}. Escribe con calma y pulsa «Ya lo he escrito».`;update();
        }else{
          let remaining=Number(pace.value)/1000;
          function tick(){if(mine!==token)return;status.textContent=`Ahora escribe con calma. Quedan ${remaining} segundos de pausa. Puedes pausar o repetir.`;if(remaining<=0){advance();return;}remaining--;timer=setTimeout(tick,1000);}
          tick();
        }
      }
    }
    function advance(){if(!started||finished||whole)return;cancel();if(index<d.chunks.length-1){index++;readChunk();}else{finished=true;paused=false;status.textContent='¡Has escuchado todos los trocitos! Revisa tu escrito. Puedes escuchar el texto completo antes de corregir.';update();}}
    bind('play',readChunk);bind('repeat',readChunk);bind('advance',advance);
    bind('previous',()=>{if(index>0){cancel();finished=false;index--;readChunk();}});
    bind('pause',()=>{cancel();paused=true;status.textContent='En pausa. Tienes todo el tiempo que necesites. Al continuar, repetimos este trocito.';update();});
    bind('restart',()=>{cancel();index=0;started=false;finished=false;paused=false;status.textContent='Volvemos al principio. Tu escrito sigue aquí. Pulsa «Empezar despacio».';update();});
    bind('whole',()=>{cancel();busy=true;whole=true;const mine=token;status.textContent='Escucha el texto completo. Después lo dictamos por trocitos o lo usamos para revisar.';update();playFile(`assets/audio/${d.id}-full.wav`,mine,()=>{busy=false;whole=false;status.textContent='Texto completo escuchado. Puedes continuar con los trocitos o revisar tu dictado.';update();});});
    pace.addEventListener('change',()=>{if(busy){cancel();paused=true;status.textContent='Ritmo cambiado. Pulsa Continuar para escuchar de nuevo este trocito.';update();}});
    function syncWriting(){const screen=mode.value==='screen';pauseReview();document.getElementById('screen-writing').hidden=!screen;document.getElementById('paper-note').hidden=screen;correction.innerHTML='';}
    mode.addEventListener('change',syncWriting);
    bind('reveal',()=>{
      if(mode.value==='screen'&&!draft.value.trim()){pauseReview();correction.innerHTML='<p class="toast">Escribe el dictado antes de corregir o elige «En mi cuaderno» si lo has hecho en papel.</p>';return;}
      cancel();paused=true;status.textContent='Audio detenido para revisar. Puedes volver a escucharlo cuando quieras.';update();
      const report=mode.value==='screen'?compareWords(d.text,draft.value):null;
      let detail='';
      if(report){const percent=Math.round(report.correct/report.total*100);detail=`<p><strong>${report.correct} de ${report.total} palabras bien escritas (${percent} %).</strong>${report.extra?` Hay ${report.extra} ${report.extra===1?'palabra añadida':'palabras añadidas'}.`:''}</p><p class="muted">Esta comparación revisa las palabras y sus tildes. Revisa también las mayúsculas y la puntuación con el modelo.</p><div class="comparison">${report.rows.map(r=>`<span class="${r.ok?'match':'miss'}">${esc(r.expected||'(sobra)')}${!r.ok?`<small>Escribiste: ${esc(r.actual)}</small>`:''}</span>`).join('')}</div>${dictationReview(missedDictationChunks(d.chunks,report.rows))}`;save(d.id,report.correct,report.total);}
      correction.innerHTML=`<div class="help-panel"><h2>🔎 Vamos a revisarlo</h2><p>Compara tu escrito con el modelo, palabra a palabra.</p><div class="model-text">${esc(d.text)}</div><div style="margin-top:20px">${detail}</div><p>☐ He dejado espacios entre las palabras.<br>☐ He empezado cada frase con mayúscula.<br>☐ He revisado los nombres propios.<br>☐ He puesto los cuatro puntos finales.<br>☐ ${esc(d.review || 'He revisado mb, mp y las tildes.')}</p><div class="check-row">${button('reviewed','Ya he revisado mi cuaderno ⭐','gold')}<a class="button secondary" href="${catalogue()}">Volver a las actividades</a></div><p class="muted" id="review-note"></p></div>`;
      document.getElementById('reviewed').hidden=!!report;
      bind('reviewed',()=>{save(d.id,null,1);document.getElementById('review-note').textContent='⭐ ¡Dictado revisado! Un paso más en tu aventura.';document.getElementById('reviewed').disabled=true;});
      const reviewButtons = correction.querySelectorAll('[data-review-audio]');
      reviewButtons.forEach(item => item.addEventListener('click', () => {
        cancel();
        update();
        const player = document.getElementById('dictation-review-audio');
        const message = document.getElementById('dictation-review-status');
        const i = Number(item.dataset.reviewAudio);
        reviewButtons.forEach(other => other.setAttribute('aria-pressed', other === item));
        message.textContent = '';
        player.src = `assets/audio/${d.id}-${i}.wav`;
        player.setAttribute('aria-label',item.textContent);
        player.hidden = false;
        player.play().catch(error => {
          if (error.name !== 'AbortError') message.textContent = 'Vuelve a pulsar el trocito para intentar escucharlo.';
        });
      }));
    });
    update();
    // Al ocultar la página, detenemos el avance para no dictar mientras el niño está fuera.
    const onHide=()=>{if(document.hidden){pauseReview();if(busy){cancel();paused=true;status.textContent='En pausa. Pulsa Continuar cuando vuelvas.';update();}}};
    document.addEventListener('visibilitychange',onHide);
    stopAudio=()=>{cancel();document.removeEventListener('visibilitychange',onHide);};
  }
  function startWorkshop(w) {
    const draftKey = `taller-${w.id}`;
    render(frame(w,`<ol class="workshop-steps">${w.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol>
      ${poetryDefinitions(w.poetry)}
      ${w.related ? `<p class="workshop-link"><a href="#${w.related[0]}">${esc(w.related[1])} →</a></p>` : ''}
      <details class="reading-context workshop-example"><summary>Ver un ejemplo</summary><p class="context-passage">${esc(w.model)}</p></details>
      <div class="writing"><label for="workshop-draft">${esc(w.label)}</label><p>Puedes usar este espacio o tu cuaderno.</p>
      <textarea id="workshop-draft" maxlength="4000"></textarea></div>
      <fieldset class="workshop-checks"><legend>Revisa tu trabajo</legend>
      ${w.checklist.map(item => `<label><input type="checkbox"> <span>${esc(item)}</span></label>`).join('')}</fieldset>
      <div class="check-row">${button('workshop-done','Marcar como revisado ✓','gold')}</div>
      <p class="workshop-status" id="workshop-status" role="status"></p>`));
    const draft = document.getElementById('workshop-draft');
    const status = document.getElementById('workshop-status');
    const checks = [...document.querySelectorAll('.workshop-checks input')];
    const flags = readLocal(`${draftKey}-revision`);
    draft.value = readLocal(draftKey);
    draft.addEventListener('input', () => writeLocal(draftKey,draft.value));
    checks.forEach((check,i) => {
      check.checked = flags[i] === '1';
      check.addEventListener('change', () => writeLocal(`${draftKey}-revision`, checks.map(box => box.checked ? '1' : '0').join('')));
    });
    if (saved[w.id]?.done) status.textContent = '⭐ Ya has revisado este taller.';
    bind('workshop-done', () => {
      if (checks.some(check => !check.checked)) {
        status.textContent = 'Marca cada casilla cuando hayas revisado ese paso.';
        return;
      }
      save(w.id,null,1);
      status.textContent = '⭐ ¡Taller revisado! Ya está en tu mochila de logros.';
    });
  }

  function route() {
    pauseStory();
    stopAudio();
    stopAudio = () => {};
    session = null;
    const id = location.hash.slice(1);
    const review = /^repasar-fallos(?:\/([^/]+))?$/.exec(id);
    if (review && startReview(review[1])) {
      onMenu = false;
      window.scrollTo(0,0);
      return;
    }
    const g = games.find(game => game.id === id);
    const d = dictations.find(dictation => dictation.id === id);
    const w = workshops.find(workshop => workshop.id === id);
    if (g || d || w) {
      onMenu = false;
      if (g) startGame(g);
      if (d) startDictation(d);
      if (w) startWorkshop(w);
      if (d || w) focus('activity-title');
      window.scrollTo(0,0);
      return;
    }
    if (Object.hasOwn(filters,id)) {
      filter = id;
      writeLocal('filtro',filter);
    }
    menu();
    if (onMenu && Object.hasOwn(filters,id)) focus(`filter-${filter}`);
    else window.scrollTo(0,0);
    onMenu = true;
  }
  window.addEventListener('hashchange',route);
  window.addEventListener('pagehide',() => { pauseStory(); stopAudio(); });
  window.addEventListener('storage',event => { if (event.key === `${key}-fallos` || event.key === null) pending = loadPending(); });
  document.addEventListener('visibilitychange',() => { if (document.hidden) pauseStory(); });
  route();
})();
