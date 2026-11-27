/* Comprobación sin dependencias: node tools/verificar.cjs */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),context={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'assets/content.js'),'utf8'),context);
vm.runInNewContext(fs.readFileSync(path.join(root,'assets/tema-2.js'),'utf8'),context);
const tema1=context.window.LenguaContent,tema2=context.window.LenguaTema2;
assert.equal(tema1.games.length,10);assert.equal(tema1.dictations.length,2);
const games=[...tema1.games,...tema2.games],dictations=[...tema1.dictations,...tema2.dictations];
const activities=[...games,...dictations,...tema2.workshops];
assert(activities.every(a=>a.theme===1||a.theme===2));
const ids=activities.map(g=>g.id);assert.equal(new Set(ids).size,activities.length);
for(const w of tema2.workshops){
  assert(w.steps.length&&w.checklist.length&&w.model);
  if(w.related)assert(games.some(g=>g.id===w.related[0]&&g.theme===w.theme));
}
let count=0;
for(const g of games){
  assert(g.questions.length>=6);
  for(const q of g.questions){
    count++;assert(q.prompt&&q.explanation&&q.answer);
    if(!g.type){assert(q.options.includes(q.answer));assert.equal(new Set(q.options).size,q.options.length);}
    if(q.full)assert.equal(q.display.replace('__',q.answer),q.full);
    if(g.type==='split'){assert.equal(q.answer.replaceAll('-',''),q.word);assert(!q.answer.includes('l-l'));assert(!q.answer.includes('r-r'));assert(!q.answer.includes('c-h'));}
    if(g.type==='build')for(const p of q.parts)assert(q.options.includes(p));
    if(g.type==='order'){
      assert.equal(new Set(q.options).size,q.options.length);
      assert.equal([...q.options].sort((a,b)=>a.localeCompare(b,'es')).join(', '),q.answer);
    }
    if(g.type==='text')assert(q.display&&q.answer===q.answer.normalize('NFC').toLocaleLowerCase('es'));
  }
}
const source=fs.readFileSync(path.join(root,'assets/app.js'),'utf8');
const idSource=source.slice(source.indexOf('  const questionId ='),source.indexOf('  const questionBank ='));
vm.runInNewContext(idSource+';globalThis.questionId=questionId;',context);
const questionIds=games.flatMap(g=>g.questions.map(q=>context.questionId(g,q)));
assert.equal(new Set(questionIds).size, count);
const dictationSource=source.slice(source.indexOf('  function tokenizeWords('),source.indexOf('  function dictationReview('));
vm.runInNewContext(dictationSource+';globalThis.compare=compareWords;globalThis.missedChunks=missedDictationChunks;',context);
assert.equal(context.compare('Amparo lleva un sombrero.','Amparo lleva un sombrero.').correct,4);
assert.equal(context.compare('Amparo lleva un sombrero.','Amparo un sombrero.').correct,3);
assert.equal(context.compare('El árbol tiene sombra.','El arbol tiene sombra.').correct,3);
assert.equal(context.compare('El niño juega.','El nino juega.').correct,2);
assert.equal(context.compare('El campo.','El campo verde.').extra,1);
assert.equal(context.compare('El campo.','').correct,0);
assert.equal(context.compare('El árbol.','El a\u0301rbol.').correct,2);
assert.equal(context.compare('El campo.','el CAMPO').correct,2);
const sampleChunks=['El niño','lee en casa.','El árbol','tiene sombra.'];
const sampleText=sampleChunks.join(' ');
const missedChunks=actual=>Array.from(context.missedChunks(sampleChunks,context.compare(sampleText,actual).rows));
assert.deepEqual(missedChunks(sampleText),[]);
assert.deepEqual(missedChunks('El nino lee en casa. El arbol tiene sombra.'),[0,2]);
assert.deepEqual(missedChunks('El niño lee casa. El árbol tiene sombra extra.'),[1,3]);
const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,'audio-manifest.json'),'utf8'));
let seconds=0;
for(const item of manifest){
  const wav=fs.readFileSync(path.join(root,'assets/audio',item.file));
  assert.equal(wav.toString('ascii',0,4),'RIFF');assert.equal(wav.toString('ascii',8,12),'WAVE');
  let offset=12,bytesPerSecond=0,dataLength=0;
  while(offset+8<=wav.length){const type=wav.toString('ascii',offset,offset+4),length=wav.readUInt32LE(offset+4);if(type==='fmt ')bytesPerSecond=wav.readUInt32LE(offset+16);if(type==='data')dataLength=length;offset+=8+length+(length%2);}
  assert(bytesPerSecond>0&&dataLength>0);assert(dataLength/bytesPerSecond>.3);seconds+=dataLength/bytesPerSecond;
}
for(const d of dictations){
  assert.equal(d.sentences.length,4);assert.equal(d.text,d.chunks.join(' '));
  assert.equal(manifest.find(a=>a.file===d.id+'-full.wav').text,d.text);
  d.chunks.forEach((c,i)=>{
    const wordCount=c.split(' ').length;
    assert(wordCount>=2&&wordCount<=4);
    const m=manifest.find(a=>a.file===`${d.id}-${i}.wav`);assert(m);
    const punctuation=c.endsWith('.')?'. Punto.':c.endsWith(',')?'. Coma.':'';
    assert.equal(m.text,c.replace(/[.,]$/,'')+punctuation);
  });
}
const listenings=games.map(g=>g.context).filter(c=>c?.audio);
for(const c of listenings)assert.equal(manifest.find(a=>a.file===c.audio).text,c.paragraphs.join(' '));
assert.equal(manifest.length,dictations.reduce((n,d)=>n+d.chunks.length+1,listenings.length));
console.log(`Correcto: ${games.length} juegos, ${count} preguntas, ${dictations.length} dictados, ${tema2.workshops.length} talleres y ${manifest.length} audios WAV (${Math.round(seconds)} s de voz).`);
console.log('Correcto: respuestas, orden alfabético, sílabas, comparación de dictados y correspondencia entre los textos y el manifiesto de audios.');
