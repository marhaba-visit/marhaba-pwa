const frame = document.querySelector('#appFrame');
const loader = document.querySelector('#loader');
const offline = document.querySelector('#offline');
const installBtn = document.querySelector('#installBtn');
const installHelp = document.querySelector('#installHelp');
const installSteps = document.querySelector('#installSteps');
const deviceText = document.querySelector('#deviceText');
const loadingText = document.querySelector('#loadingText');
const IS_IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let deferredInstall = null;
let loadingTimer = null;
let loadRequest = 0;
const standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
document.body.classList.toggle('standalone', standalone);
if (standalone) installBtn.hidden = true;

function showOffline() {
  clearTimeout(loadingTimer);
  loader.hidden = true;
  frame.hidden = true;
  offline.hidden = false;
}

async function loadApp() {
  const request = ++loadRequest;
  clearTimeout(loadingTimer);
  if (!navigator.onLine) {
    showOffline();
    return;
  }
  offline.hidden = true;
  frame.hidden = false;
  loader.hidden = false;
  loadingText.textContent = 'Opening your Holcim El-Djazaïr companion…';
  try {
    const response = await fetch('./icons/favicon.png?connectivity=' + Date.now(), {cache: 'no-store'});
    if (!response.ok) throw new Error('Connection unavailable');
  } catch {
    if (request === loadRequest) showOffline();
    return;
  }
  if (request !== loadRequest) return;
  if (IS_IOS) {
    // Safari blocks Google sign-in cookies inside an iframe: open the app directly (first-party).
    loadingText.textContent = 'Opening MARHABA…';
    location.replace(frame.dataset.src);
    return;
  }
  frame.src = frame.dataset.src;
  loadingTimer = setTimeout(() => {
    loadingText.textContent = 'This is taking longer than usual. Check your Holcim sign-in or use “Open in browser”.';
  }, 15000);
}

frame.addEventListener('load', () => {
  if (frame.src === 'about:blank') return;
  clearTimeout(loadingTimer);
  loader.hidden = true;
});
document.querySelector('#retryBtn').addEventListener('click', loadApp);
window.addEventListener('online', loadApp);
window.addEventListener('offline', loadApp);

function instructions() {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/.test(ua)) return {
    device: 'On iPhone or iPad, use Safari to install MARHABA.',
    steps: ['Tap the Share button in Safari.', 'Choose “Add to Home Screen”.', 'Tap “Add”. The MARHABA icon will appear on your home screen.']
  };
  if (/Android/.test(ua)) return {
    device: 'On Android, use Chrome to install MARHABA.',
    steps: ['Open the Chrome menu ⋮.', 'Tap “Install app” or “Add to Home screen”.', 'Confirm “Install”. The MARHABA icon will appear on your home screen.']
  };
  return {
    device: 'On your computer, use Chrome or Microsoft Edge.',
    steps: ['Click the install icon in the address bar, or open the browser menu.', 'Choose “Install app” or “Install this site as an app”.', 'Confirm “Install”. MARHABA will open in its own window.']
  };
}

installBtn.addEventListener('click', async () => {
  if (deferredInstall) {
    deferredInstall.prompt();
    await deferredInstall.userChoice;
    deferredInstall = null;
    return;
  }
  const help = instructions();
  deviceText.textContent = help.device;
  installSteps.replaceChildren(...help.steps.map(text => {
    const li = document.createElement('li');
    li.textContent = text;
    return li;
  }));
  installHelp.showModal();
});
document.querySelector('#closeHelp').addEventListener('click', () => installHelp.close());
installHelp.addEventListener('click', event => {
  if (event.target === installHelp) installHelp.close();
});
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  deferredInstall = event;
});
window.addEventListener('appinstalled', () => {
  deferredInstall = null;
  installBtn.hidden = true;
  const toast = document.querySelector('#toast');
  toast.hidden = false;
  setTimeout(() => { toast.hidden = true; }, 3000);
});

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js'));
}
loadApp();
