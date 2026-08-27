document.getElementById('year').textContent = new Date().getFullYear();

  // IST clock
  function updateClock(){
    const el = document.getElementById('ist-clock');
    if(!el) return;
    const now = new Date();
    const ist = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
    const h = ist.getHours().toString().padStart(2,'0');
    const m = ist.getMinutes().toString().padStart(2,'0');
    el.textContent = 'IST ' + h + ':' + m;
  }
  updateClock();
  setInterval(updateClock, 15000);

  // scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));