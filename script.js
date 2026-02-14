// Cute interactive behavior for the Valentine page
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const buttonArea = document.getElementById('button-area');
const celebrate = document.getElementById('celebrate');

// Keep track so 'No' doesn't escape off screen repeatedly
let noAttempts = 0;

function randomPositionWithin(parentRect, elemRect) {
  const padding = 12;
  const maxLeft = Math.max(0, parentRect.width - elemRect.width - padding);
  const maxTop = Math.max(0, parentRect.height - elemRect.height - padding);
  const left = Math.floor(Math.random() * (maxLeft + 1));
  const top = Math.floor(Math.random() * (maxTop + 1));
  return {left, top};
}

function moveNoButton() {
  const parentRect = buttonArea.getBoundingClientRect();
  const elemRect = noBtn.getBoundingClientRect();
  const pos = randomPositionWithin(parentRect, elemRect);
  // set relative to parent
  noBtn.style.left = `${pos.left}px`;
  noBtn.style.top = `${pos.top}px`;
  noAttempts++;
}

// Move away when the user tries to hover or approaches
noBtn.addEventListener('mouseenter', (e) => {
  moveNoButton();
});

// For touch devices, move on touchstart
noBtn.addEventListener('touchstart', (e) => {
  e.preventDefault();
  moveNoButton();
});

// Prevent click from doing anything
noBtn.addEventListener('click', (e) => {
  e.preventDefault();
  // subtle wiggle to show it's unclickable
  noBtn.animate([
    {transform:'translateX(0)'},
    {transform:'translateX(-6px)'},
    {transform:'translateX(6px)'},
    {transform:'translateX(0)'}
  ],{duration:300,iterations:1});
});

// Yes flow: play hearts and show Thank You
yesBtn.addEventListener('click', async (e) => {
  // show celebration overlay
  celebrate.classList.remove('hidden');
  celebrate.setAttribute('aria-hidden', 'false');

  // create many hearts that float up
  for (let i=0;i<20;i++){
    spawnHeart(i);
    await delay(80);
  }

  // show central message after a short delay
  setTimeout(()=>{
    // keep overlay for a bit, then hide
    // we keep it visible so Charath can enjoy
  },300);
});

function delay(ms){return new Promise(r=>setTimeout(r,ms))}

function spawnHeart(i){
  const heart = document.createElement('div');
  heart.className='heart';
  // random starting position near the Yes button
  const yesRect = yesBtn.getBoundingClientRect();
  const startX = yesRect.left + yesRect.width/2 + (Math.random()*120-60);
  const startY = yesRect.top + (Math.random()*20-10);
  heart.style.left = `${startX}px`;
  heart.style.top = `${startY}px`;

  document.body.appendChild(heart);

  // random animation duration and horizontal drift
  const duration = 2200 + Math.random()*1200;
  const drift = (Math.random()*120-60);
  heart.style.transition = `transform ${duration}ms linear, opacity ${duration}ms linear`;
  // trigger animation end state
  requestAnimationFrame(()=>{
    heart.style.transform = `translate(${drift}px,-420px) rotate(${Math.random()*720-360}deg) scale(${1+Math.random()})`;
    heart.style.opacity = '0';
  });

  // cleanup
  setTimeout(()=>{
    heart.remove();
  }, duration+200);
}

// small helper: set initial position of No button so it sits nicely
function layoutInitialNo(){
  noBtn.style.left = '220px';
  noBtn.style.top = '8px';
}

layoutInitialNo();

// optionally, ensure the No button stays fully inside on window resize
window.addEventListener('resize', ()=>{
  const parentRect = buttonArea.getBoundingClientRect();
  const elemRect = noBtn.getBoundingClientRect();
  // if out of bounds, reset
  if (elemRect.right > parentRect.right || elemRect.bottom > parentRect.bottom) {
    layoutInitialNo();
  }
});
