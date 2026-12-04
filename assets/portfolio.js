'use strict';
const catalog = {
 simple:['Simple','Clean, complete phrases for explainers and tutorials.'],
 karaoke:['Karaoke','The highlight follows the spoken words across a full phrase.'],
 lower:['Lower Bar','A translucent strip gives captions contrast over busier footage.'],
 box:['Box (Look 1)','A compact yellow box moves with the word being spoken.'],
 hormozi:['Hormozi','Punchy uppercase phrases with selected words in yellow.'],
 pop:['Word Pop','Each word pops into view and builds into a phrase.'],
 raw:['No captions','The same picture, audio, and moment, with no subtitle overlay.']
};
const q = s => document.querySelector(s);
const video=q('#demo'), poster=q('#poster'), play=q('#start'), note=q('#style-note'), label=q('#style-name'), raw=q('#raw'), select=q('#brief-style'), brief=q('#brief-text');
const choices=[...document.querySelectorAll('[data-style]')];
const publicUrl='https://rastintj.github.io/';
const requested=new URLSearchParams(location.search).get('style');
let active=choices.some(b=>b.dataset.style===requested)?requested:'simple';
let chosen=active, mounted=false, pending=null;
function briefText(){
 const style=catalog[select.value][0];
 brief.value=`Hi Rastin, I’d like Basic Subtitles in the ${style} style for one finished English vertical clip (up to 60 seconds). I’ll share the clip, correct spellings, and any brand preferences in this conversation.`;
 q('#brief-status').textContent='';
}
function paint(){
 const [name,description]=catalog[active];
 choices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.style===active)));
 raw.setAttribute('aria-pressed',String(active==='raw'));
 raw.textContent=active==='raw'?'Back to '+catalog[chosen][0]:'Compare without captions';
 label.textContent=name.toUpperCase();
 note.textContent=name+': '+description;
 video.setAttribute('aria-label','Soda-can design sample, '+name);
}
function apply(key){
 if(key===active)return;
 const prior=mounted?(pending??{time:video.ended?0:video.currentTime,play:!video.paused&&!video.ended}):null;
 active=key;
 if(key!=='raw'){chosen=key;select.value=key;briefText();}
 paint();
 if(prior){pending=prior;video.src='assets/media/'+key+'.mp4';video.load();}
}
function begin(){
 if(mounted){video.play().catch(()=>{});return;}
 mounted=true;
 poster.hidden=true;play.hidden=true;video.hidden=false;
 video.src='assets/media/'+active+'.mp4';
 video.play().catch(()=>{});
 video.focus({preventScroll:true});
}
play.addEventListener('click',begin);
q('a[href="#demo-panel"]').addEventListener('click',begin);
video.addEventListener('loadedmetadata',()=>{
 if(!pending)return;
 const state=pending;pending=null;
 video.currentTime=Math.max(0,Math.min(state.time,video.duration-.04));
 if(state.play)video.play().catch(()=>{});
});
video.addEventListener('error',()=>{pending=null;note.textContent='Video could not load. Try another style or reload the page.';});
choices.forEach(b=>b.addEventListener('click',()=>apply(b.dataset.style)));
raw.addEventListener('click',()=>apply(active==='raw'?chosen:'raw'));
select.addEventListener('change',briefText);
async function copy(text,out,fallback){
 try{await navigator.clipboard.writeText(text);out.textContent='Copied.';}
 catch{ if(fallback){fallback.focus();fallback.select();out.textContent='Press Ctrl+C or Command+C to copy.';}else{out.textContent=text;} }
}
q('#copy-brief').addEventListener('click',()=>copy(brief.value,q('#brief-status'),brief));
q('#copy-link').addEventListener('click',()=>copy(publicUrl+'?style='+encodeURIComponent(chosen)+'#work',q('#share-status')));
select.value=chosen;briefText();paint();
