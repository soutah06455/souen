(function(){
var KEY='souen_img_mode';
var imgs=[].slice.call(document.querySelectorAll('[data-img]')),t=document.getElementById('imgToggle');
function apply(on){imgs.forEach(function(el){el.style.setProperty('--img','url("'+el.getAttribute('data-img')+'")');el.classList.toggle('imgon',on)});if(t)t.textContent=on?'仮画像を消す':'仮画像を出す'}
var on=true;try{on=localStorage.getItem(KEY)!=='0'}catch(e){}
apply(on);
if(t)t.addEventListener('click',function(e){e.preventDefault();on=!on;try{localStorage.setItem(KEY,on?'1':'0')}catch(e){}apply(on)});
// スクロールで出現
var els=[].slice.call(document.querySelectorAll('.io:not(.in),.wipe:not(.in)'));
function chk(){var vh=window.innerHeight||document.documentElement.clientHeight;els=els.filter(function(el){var r=el.getBoundingClientRect();if(r.top<vh-30&&r.bottom>0){el.classList.add('in');return false}return true})}
window.addEventListener('scroll',chk,{passive:true});window.addEventListener('resize',chk);window.addEventListener('load',chk);chk();setInterval(chk,400);
// メニュー
document.querySelectorAll('[data-menu]').forEach(function(b){b.addEventListener('click',function(e){var m=b.getAttribute('data-menu');if(m!=='link')e.preventDefault();document.body.classList.toggle('menu-open',m==='open')})});
// 募集のオン／オフ
var r=document.getElementById('recToggle');
if(r)r.addEventListener('click',function(e){e.preventDefault();var c=document.body.classList.toggle('closed');r.textContent=c?'募集中の表示に戻す':'募集を止めた時の表示';r.classList.toggle('on',c)});
// 数字のカウントアップ
var cs=[].slice.call(document.querySelectorAll('[data-count]'));
function cnt(){var vh=window.innerHeight;cs=cs.filter(function(el){var b=el.getBoundingClientRect();if(b.top<vh-30&&b.bottom>0){var to=+el.getAttribute('data-count'),cur=0,iv=setInterval(function(){cur++;el.textContent=Math.min(cur,to);if(cur>=to)clearInterval(iv)},450/Math.max(to,1));return false}return true})}
window.addEventListener('scroll',cnt,{passive:true});cnt();setInterval(cnt,400);
})();
