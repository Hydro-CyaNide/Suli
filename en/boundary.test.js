'use strict';
const test=require('node:test'),A=require('node:assert/strict');
const S=require('./syntax'),L=require('./semantics'),W=require('./lexicon');
const d=L.dictionary(W,{mods:['logic','math'],strict:true});
const read=s=>L.translate(S.parse(s),d).compact;
test('ne and sentence termination',()=>{
 A.deepEqual(S.sentences('wipodanagatutomiNEyubiyene。\n'),['wipodanagatutomi','yubiye']);
 A.deepEqual(S.sentences('wi biye ne. ne Yu biye'),['wi biye','Yu biye']);
 A.equal(read('wi poda na gatu tomi ne.'),read('wi poda na gatu tomi ni'));
 A.deepEqual(S.records('wi biye ne yu biye\nyu musu'),['wi biye ne yu biye','yu musu']);
 A.throws(()=>S.parse('wi biye ne yu biye'),/discourse/);
 for(const s of ['ne','wi no','na ne','wi i ne','ni ne']) A.throws(()=>S.parse(s));
 A.throws(()=>S.sentences('ne。ne'));
 for(const w of W) A.deepEqual(S.sentences(w.word+'newi'),[w.word,'wi']);
});
test('ne inside content and compound boundaries',()=>{
 for(const s of ['oNene','aNone','eNene','nuNeneiNeneo','「ne. NE」','nue wa ne. ne wa','peyanye','peyanwe','peyanwo'])
   A.deepEqual(S.sentences(s+' ne wi'),[s,'wi']);
 A.throws(()=>S.sentences('nue wa ne wane wi'));
 const str='wi poda na gatu liyu hoti. hoti biye.';
 const as=s=>L.discourse(S.sentences(s).map(S.parse),d).logic;
 A.deepEqual(as(str.replace('. ',' ne ')),as(str));
});
test('Quoted and reported quiet speech',()=>{
 A.throws(()=>read('Yu musu eHola'));
 A.equal(read('Na yu lume 「hello」 ni fohi na yuimusu gami'),'∃r1:e.((lume(r1, yu°, Text("hello")) ∧ musu(r1, yu°)))');
 A.equal(read('Na yu sewi wiubiye ni fohi na yuimusu gami'),'∃r1:e.((sewi(r1, yu°, ⟨biye°(wi°)⟩) ∧ musu(r1, yu°)))');
});
