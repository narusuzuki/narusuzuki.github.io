'use strict';

const players = [...document.querySelectorAll('.demo-window video')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const visibilityObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) entry.target.pause();
      }
    })
  : null;

for (const player of players) {
  if (reducedMotion && player.autoplay) {
    player.autoplay = false;
    player.pause();
  }
  player.addEventListener('play', () => {
    for (const other of players) {
      if (other !== player) other.pause();
    }
  });
  visibilityObserver?.observe(player);
}

const citation=document.querySelector('#citation');document.querySelector('a[href="#citation"]').addEventListener('click',()=>citation.open=true);
const copy=document.querySelector('#copy-citation');copy.addEventListener('click',async()=>{
 const code=document.querySelector('#bibtex');
 try{await navigator.clipboard.writeText(code.textContent);copy.textContent='Copied';setTimeout(()=>copy.textContent='Copy',1600);}
 catch{const range=document.createRange();range.selectNodeContents(code);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);copy.textContent='Select & copy';}
});
