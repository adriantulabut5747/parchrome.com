// Ported from 11layout.js "FEEDBACK BOX" (Oct 24 2026): builds the form inside every
// <div data-feedback> and sends it to Firestore "feedback" (type, message, email, rating,
// createdAt, page). Look: shell.css "FEEDBACK BOX". Firebase (~300 KB) loads the first time
// someone touches a form, not with the page. Spam guard: 5 sends per 10 minutes per browser.
//
// The Firebase settings are not in the repo: build with VITE_FEEDBACK_FIREBASE (that config as
// JSON). Without it the form still shows, and sending says it couldn't be sent.

type FirebaseCompat = {
  apps: unknown[];
  initializeApp: (c: object) => void;
  firestore: (() => { collection: (n: string) => { add: (d: object) => Promise<unknown> } }) & { FieldValue: { serverTimestamp: () => unknown } };
};
const fb = () => (window as unknown as { firebase?: FirebaseCompat }).firebase;

const CONFIG = (() => {
  const raw = import.meta.env.VITE_FEEDBACK_FIREBASE as string | undefined;
  try { return raw ? (JSON.parse(raw) as object) : null; } catch { return null; }
})();

const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/></svg>';
// [value, tab label, message placeholder]; the first one is the default tab.
const TYPES: [string, string, string][] = [
  ['suggestion', 'Suggestion', 'Which guide, game or tool would you like to see?'],
  ['rating', 'Rate us', 'Tell us why you gave this rating (optional)'],
  ['bug', 'Report a bug', 'Describe the bug and the page you found it on'],
];
const ICONS = {
  error: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7v6"/><path d="M12 17h.01"/></svg>',
  success: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
};
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;
const LOG_KEY = 'parchrome_feedback_log';

let fbLoad: Promise<unknown> | null = null;
function loadScript(src: string) {
  return new Promise((ok, fail) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = ok;
    s.onerror = fail;
    document.head.appendChild(s);
  });
}
function firebaseReady() {
  if (!CONFIG) return Promise.reject(new Error('feedback: no Firebase settings in this build'));
  if (!fbLoad) {
    const base = 'https://www.gstatic.com/firebasejs/10.13.0/';
    const f = fb();
    fbLoad = (f && typeof f.firestore === 'function' ? Promise.resolve() : loadScript(base + 'firebase-app-compat.js').then(() => loadScript(base + 'firebase-firestore-compat.js')))
      .catch(e => { fbLoad = null; throw e; }); // a failed load is retried on the next send
  }
  return fbLoad;
}

/**
 * The feedback project's Firestore, for other parts of the site that keep a little shared data there
 * (Clash Royale deck likes go in layoutLikes). Loads Firebase on first use; fails without the settings.
 */
export function feedbackFirestore(): Promise<any> { // eslint-disable-line @typescript-eslint/no-explicit-any
  return firebaseReady().then(() => {
    const f = fb()!;
    if (!f.apps.length) f.initializeApp(CONFIG!);
    return f.firestore();
  });
}

let modal: HTMLDialogElement | null = null;
function showModal(text: string, type?: 'success') {
  if (!modal) {
    modal = document.createElement('dialog');
    modal.className = 'fb-modal';
    modal.innerHTML = '<div class="fb-modal-icon"></div><p></p><form method="dialog"><button class="fb-ok">OK</button></form>';
    modal.addEventListener('click', e => { if (e.target === modal) modal!.close(); }); // the backdrop closes it
    document.body.appendChild(modal);
  }
  const icon = modal.querySelector('.fb-modal-icon')!;
  icon.innerHTML = ICONS[type === 'success' ? 'success' : 'error'];
  icon.classList.toggle('is-success', type === 'success');
  modal.querySelector('p')!.textContent = text;
  if (modal.showModal) modal.showModal(); else alert(text);
}

function sentLog(): number[] {
  try {
    const cutoff = Date.now() - WINDOW_MS;
    return ((JSON.parse(localStorage.getItem(LOG_KEY) || '[]') as number[]) || []).filter(t => t > cutoff);
  } catch { return []; }
}
function recordSend() {
  try { localStorage.setItem(LOG_KEY, JSON.stringify(sentLog().concat(Date.now()))); } catch { /* private mode */ }
}
function wait(ms: number) {
  const s = Math.ceil(ms / 1000);
  return s >= 60 ? Math.floor(s / 60) + 'm ' + (s % 60) + 's' : s + 's';
}

let count = 0;
const built = new WeakSet<HTMLElement>(); // boxes already holding a form (kept off the markup)
/** Builds the form in every empty feedback box on the page. Safe to call again after a page change. */
export function mountFeedback(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-feedback]').forEach(mount => {
    if (built.has(mount)) return;
    built.add(mount);
    const id = 'fb' + count++; // keeps names/ids unique if a page has two boxes
    mount.innerHTML =
      '<form class="fb" novalidate>' +
        '<fieldset class="fb-seg"><legend class="sr-only">Feedback type</legend>' +
          TYPES.map((t, i) => '<label><input type="radio" name="' + id + 'Type" value="' + t[0] + '"' + (i ? '' : ' checked') + '><span>' + t[1] + '</span></label>').join('') +
        '</fieldset>' +
        '<fieldset class="fb-stars" hidden><legend class="sr-only">Your rating</legend>' +
          [1, 2, 3, 4, 5].map(v => '<label><input type="radio" name="' + id + 'Rating" value="' + v + '" aria-label="' + v + ' star' + (v > 1 ? 's' : '') + '">' + STAR + '</label>').join('') +
        '</fieldset>' +
        '<label class="sr-only" for="' + id + 'Msg">Message</label>' +
        '<textarea class="fb-field" id="' + id + 'Msg" placeholder="' + TYPES[0][2] + '"></textarea>' +
        '<div class="fb-row">' +
          '<label class="sr-only" for="' + id + 'Who">Email or in-game name</label>' +
          '<input class="fb-field" id="' + id + 'Who" type="text" placeholder="Email or in-game name (required)" autocomplete="email">' +
          '<button class="fb-send" type="submit">Send</button>' +
        '</div>' +
      '</form>';

    const form = mount.querySelector('form')!;
    const stars = form.querySelector<HTMLElement>('.fb-stars')!;
    const message = form.querySelector('textarea')!;
    const email = form.querySelector<HTMLInputElement>('input[type="text"]')!;
    const submit = form.querySelector<HTMLButtonElement>('.fb-send')!;
    let type = TYPES[0][0];
    let rating = 0;

    const paint = () => {
      stars.hidden = type !== 'rating';
      message.placeholder = TYPES.find(t => t[0] === type)![2];
      stars.querySelectorAll('label').forEach((l, i) => l.classList.toggle('is-on', i < rating));
    };
    form.addEventListener('focusin', () => { firebaseReady().catch(() => {}); }, { once: true });
    form.addEventListener('change', e => {
      const t = e.target as HTMLInputElement;
      if (t.name === id + 'Type') type = t.value;
      if (t.name === id + 'Rating') rating = Number(t.value);
      paint();
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      const text = message.value.trim();
      const who = email.value.trim();
      if (type === 'rating' && !rating) return showModal('Pick a star rating before sending.');
      if (type !== 'rating' && !text) return showModal('Write a message before sending.');
      if (!who) { showModal('Add your email or in-game name before sending.'); email.focus(); return; }
      const log = sentLog();
      if (log.length >= LIMIT) {
        return showModal('You have sent ' + LIMIT + ' messages in the last 10 minutes. Wait ' + wait(Math.min(...log) + WINDOW_MS - Date.now()) + ' before sending another.');
      }
      submit.disabled = true;
      submit.textContent = 'Sending...';
      firebaseReady().then(() => {
        const f = fb()!;
        if (!f.apps.length) f.initializeApp(CONFIG!);
        return f.firestore().collection('feedback').add({
          type, message: text, email: who,
          rating: type === 'rating' ? rating : null,
          createdAt: f.firestore.FieldValue.serverTimestamp(),
          page: location.pathname,
        });
      }).then(() => {
        recordSend();
        showModal('Thanks. Your feedback was sent.', 'success');
        form.reset();
        type = TYPES[0][0];
        rating = 0;
        paint();
      }).catch(err => {
        console.error('Feedback submit error:', err);
        showModal('Your feedback could not be sent. Check your connection and try again.');
      }).finally(() => {
        submit.disabled = false;
        submit.textContent = 'Send';
      });
    });
  });
}
