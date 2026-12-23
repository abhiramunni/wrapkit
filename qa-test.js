const fs=require('fs');const {JSDOM}=require('../sundown/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const errors=[];const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://abhiramunni.github.io/wrapkit/',pretendToBeVisual:true,beforeParse(w){w.addEventListener('error',e=>errors.push(e.message))}});
const d=dom.window.document,$=id=>d.getElementById(id),fire=el=>el.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
// defaults 30x20x10 overlap5 roll70 cross bow40: sheet 65x50, ribbon 60+40+40+40=180, cost .5*60+1.8*25+8=83
ok($('stSheet').textContent==='65 × 50','sheet '+$('stSheet').textContent);
ok($('stRibbon').textContent==='1.80 m','ribbon stat');
ok($('rRibbon').textContent==='180 cm','ribbon 180');
ok($('rCost').textContent==='₹83','cost 83 '+$('rCost').textContent);
ok($('verdict').textContent.includes('Cut 50 cm'),'cut 50');
ok($('sheetHint').textContent.includes('7%'),'waste 7% '+$('sheetHint').textContent);
// batch samples: paper 50+72+47=169, ribbon 180+272+184=636, count4, cost 101.4+159+32=292.4
ok($('bPaper').textContent==='1.69 m','batch paper '+$('bPaper').textContent);
ok($('bRibbon').textContent==='6.36 m','batch ribbon '+$('bRibbon').textContent);
ok($('bTape').textContent==='12 + 4','tape+tags');
ok($('bCost').textContent==='₹292','batch cost '+$('bCost').textContent);
ok($('stBatch').textContent==='4','batch count');
ok(d.querySelectorAll('#batchBody tr').length===3,'3 sample rows');
ok(d.querySelectorAll('#presets button').length===6,'6 presets');
ok(d.querySelectorAll('#guideGrid .card').length===6,'6 guides');
ok(d.querySelectorAll('[data-check]').length===7,'7 checks');
ok(d.querySelectorAll('#rollCards .roll').length===3,'3 roll cards');
ok($('rollCards').textContent.includes('Least waste'),'least waste badge');
// 50cm roll turned: cut65 waste0 -> best is 50
ok(d.querySelector('#rollCards .best').textContent.includes('50 cm'),'best roll 50');
// mug preset 12 cube: sheet 53x36 ribbon 136
d.querySelectorAll('#presets button')[1].click();
ok($('stSheet').textContent==='53 × 36','mug sheet '+$('stSheet').textContent);
ok($('rRibbon').textContent==='136 cm','mug ribbon '+$('rRibbon').textContent);
// bottle preset cylinder l30 d10: sheet ceil(pi*10+5)=37 x 40, ribbon cross 60+62.8+40=163
d.querySelectorAll('#presets button')[5].click();
ok($('inShape').value==='cylinder','bottle shape');
ok($('stSheet').textContent==='37 × 40','bottle sheet '+$('stSheet').textContent);
ok($('rRibbon').textContent==='163 cm','bottle ribbon '+$('rRibbon').textContent);
// back to book, single band: 40+20+40=100
d.querySelectorAll('#presets button')[0].click();
$('inStyle').value='band';fire($('inStyle'));
ok($('rRibbon').textContent==='100 cm','band ribbon '+$('rRibbon').textContent);
$('inStyle').value='none';fire($('inStyle'));
ok($('rRibbon').textContent==='0 cm','no ribbon');
ok($('bow').style.display==='none','bow hidden');
$('inStyle').value='cross';fire($('inStyle'));
// narrow roll 40: sheet 65x50 neither fits
$('inRoll').value=40;fire($('inRoll'));
ok($('verdict').textContent.includes('Too wide'),'too wide verdict');
$('inRoll').value=70;fire($('inRoll'));
// add parcel
$('inName').value='Test <b>gift</b>';$('inQty').value=2;$('addBtn').click();
ok(d.querySelectorAll('#batchBody tr').length===4,'added row');
ok($('batchBody').innerHTML.includes('&lt;b&gt;'),'name escaped');
ok($('stBatch').textContent==='6','count 6 after add');
// remove it
d.querySelectorAll('[data-del]')[3].click();
ok(d.querySelectorAll('#batchBody tr').length===3,'removed row');
// checklist
const cb=d.querySelector('[data-check="0"]');cb.checked=true;cb.dispatchEvent(new dom.window.Event('change',{bubbles:true}));
ok($('checkProgress').textContent.includes('1 of 7'),'check progress '+$('checkProgress').textContent);
// remove samples
$('samplesBtn').click();
ok($('batchBody').textContent.includes('Nothing here yet'),'samples removed');
// erase two-tap
$('eraseBtn').click();ok($('eraseBtn').textContent.includes('again'),'erase armed');
$('eraseBtn').click();ok($('stBatch').textContent==='0','erased');
// persistence written
ok(!!dom.window.localStorage.getItem('wrapkit_v1'),'localStorage saved');
// no emoji pictographs
ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html),'no pictographic emoji');
ok(errors.length===0,'no errors '+errors.join(';'));
console.log(pass+'/'+(pass+fail)+' passed');process.exit(fail?1:0);
