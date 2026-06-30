
  // ---------- Floating background hearts ----------
  const heartField = document.getElementById('heart-field');
  const heartGlyphs = ['❤','💕','💗','♡'];
  const heartCount = window.innerWidth < 600 ? 12 : 20;

  for(let i=0;i<heartCount;i++){
    const h = document.createElement('span');
    h.className = 'bg-heart';
    h.textContent = heartGlyphs[Math.floor(Math.random()*heartGlyphs.length)];
    const size = 12 + Math.random()*22;
    h.style.fontSize = size + 'px';
    h.style.left = Math.random()*100 + '%';
    const duration = 10 + Math.random()*12;
    h.style.animationDuration = duration + 's';
    h.style.animationDelay = (Math.random()*duration) + 's';
    heartField.appendChild(h);
  }

  // ---------- Scroll fade-up reveal ----------
  const fadeEls = document.querySelectorAll('.fade-up');
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.15 });
  fadeEls.forEach(el=>observer.observe(el));

  // ---------- Typewriter effect for the letter ----------
  const letterText =
`We had a great time together and I will always cherish every moment I spent with you.

I know I messed up everything... but I can't lose you.

Yaar... I love you more than anything. ❤️

Mai janta hu kya hua hai aur kya nahi.
Lekin ek suruwat hum abhi bhi kar sakte hai.

Mai apna POV shayad kabhi properly samjha na paun... Aur shayad aap bhi na samjho.
Isiliye uss baat ko wahi chhod dete hai...
Aur aage badhte hai.
Sath rehte hai.
Ek dusre ke.

At least for once... hum log ek dusre ke hi hai.

I love you meri jaan. 🍷❤️`;

  const target = document.getElementById('typewriter-target');
  let typed = false;

  function typewrite(){
    if(typed) return;
    typed = true;
    let i = 0;
    target.textContent = '';
    const cursor = document.createElement('span');
    cursor.className = 'typewriter-cursor';
    cursor.textContent = '\u00A0';

    function step(){
      if(i < letterText.length){
        target.textContent = letterText.slice(0, i+1);
        target.appendChild(cursor);
        i++;
        setTimeout(step, 18);
      } else {
        target.appendChild(cursor);
      }
    }
    step();
  }

  const letterCard = document.querySelector('.letter-card');
  const letterObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        typewrite();
        letterObserver.disconnect();
      }
    });
  }, { threshold: 0.3 });
  letterObserver.observe(letterCard);

  // ---------- Music toggle ----------
  const musicBtn = document.getElementById('music-btn');
  const audio = document.getElementById('bg-audio');
  let playing = false;

  musicBtn.addEventListener('click', ()=>{
    if(!playing){
      audio.play().catch(()=>{ /* placeholder audio src, will fail silently until replaced */ });
      musicBtn.classList.add('playing');
      playing = true;
    } else {
      audio.pause();
      musicBtn.classList.remove('playing');
      playing = false;
    }
  });
