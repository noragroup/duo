// DUO — annonces de versions. Changer id pour chaque nouvelle annonce.
const ANNOUNCEMENT = {
    enabled: true,
    id: 'v0.6-noel-2026',
    expiresAt: '2026-12-25T00:00:00+01:00', // null pour une annonce sans expiration
    eyebrow: 'ANNONCE OFFICIELLE',
    title: 'Rendez-vous le 25 Décembre pour découvrir DUO v0.6',
    sections: [
        { title: '✨ Des bugs réglés !', text: 'Un contre-duo à nouveau fonctionnel, mais surtout +2 cartes lorsque vous finissez avec un joker !' },
        { title: '🔄 DUO Flip! arrive !', text: 'Découvre un nouveau mode où chaque carte possède deux faces. Un simple retournement peut bouleverser toute la partie !' },
        { title: '🎁 Une dernière surprise...', text: 'Un autre mode inédit se cache sous le sapin. Prépare-toi à repousser les limites du jeu comme jamais auparavant...' }
    ],
    footer: 'Mais chut... il faudra attendre Noël pour en savoir plus.',
    closeLabel: 'Vivement le 25 décembre !'
};

function initAnnouncements() {
    const a = ANNOUNCEMENT;
    const active = () => a.enabled && (!a.expiresAt || Date.now() < Date.parse(a.expiresAt));
    if (!active()) return;
    const style = document.createElement('style');
    style.textContent = `
    #duo-announcement-launch { display:block; margin:12px auto; padding:12px 24px; border:1px solid #e8c66c; border-radius:12px; background:#392653; color:#ffe6a0; font:700 16px inherit; font-family:inherit; font-size:16px; font-weight:700; cursor:pointer; }
    #duo-announcement-dialog { box-sizing:border-box; width:min(520px,calc(100% - 28px)); max-height:calc(100dvh - 28px); padding:0; border:1px solid #8064a8; border-radius:22px; background:linear-gradient(145deg,#32204d,#171126); color:#fff; font-family:inherit; text-align:left; overflow:auto; box-shadow:0 20px 70px #0009; }
    #duo-announcement-dialog::backdrop { background:#080512c9; }
    #duo-announcement-dialog[open] { animation:duo-announcement-in .22s ease-out; }
    #duo-announcement-dialog .da-inner { padding:clamp(18px,5vw,32px); }
    #duo-announcement-dialog .da-top { display:flex; justify-content:space-between; align-items:center; gap:12px; color:#d5c4ed; font-size:11px; letter-spacing:1.5px; }
    #duo-announcement-dialog .da-close { background:transparent; color:white; border:0; font-size:28px; cursor:pointer; padding:4px 10px; }
    #duo-announcement-dialog .da-art { text-align:center; font-size:44px; margin:10px 0; }
    #duo-announcement-dialog h2 { color:#ffe29a; text-align:center; font-size:clamp(20px,5vw,28px); line-height:1.25; margin:12px 0 24px; }
    #duo-announcement-dialog section { border-top:1px solid #ffffff24; padding:16px 0; }
    #duo-announcement-dialog h3 { font-size:18px; margin:0 0 8px; color:#fff; }
    #duo-announcement-dialog p { font-size:14px; line-height:1.6; margin:0; color:#e7def5; }
    #duo-announcement-dialog .da-footer { text-align:center; font-style:italic; color:#cbb6ed; margin:0 0 18px; }
    #duo-announcement-dialog .da-confirm { width:100%; border:0; border-radius:12px; background:#7952c4; color:white; font:inherit; font-weight:700; padding:14px; cursor:pointer; }
    @keyframes duo-announcement-in { from { opacity:0; transform:scale(.96); } to { opacity:1; transform:scale(1); } }
    @media(prefers-reduced-motion:reduce) { #duo-announcement-dialog[open] { animation:none; } }
    `;
    document.head.append(style);
    const make = (tag, cls, text) => { const el = document.createElement(tag); if (cls) el.className = cls; if (text) el.textContent = text; return el; };
    const launch = make('button', '', '📢 Annonce !'); launch.id = 'duo-announcement-launch'; launch.type = 'button';
    const home = document.getElementById('home-screen');
    if (!home) return;
    home.append(launch);
    const dialog = make('dialog'); dialog.id = 'duo-announcement-dialog'; dialog.setAttribute('aria-labelledby', 'duo-announcement-title');
    const inner = make('div', 'da-inner'), top = make('div', 'da-top'), close = make('button', 'da-close', '×');
    close.type = 'button'; close.setAttribute('aria-label', 'Fermer l’annonce'); top.append(make('span', '', a.eyebrow), close);
    const art = make('div', 'da-art', '🎄  🃏  🎁'); art.setAttribute('aria-hidden', 'true');
    const title = make('h2', '', a.title); title.id = 'duo-announcement-title'; inner.append(top, art, title);
    for (const s of a.sections) { const section = make('section'); section.append(make('h3', '', s.title), make('p', '', s.text)); inner.append(section); }
    const confirm = make('button', 'da-confirm', a.closeLabel); confirm.type = 'button'; inner.append(make('p', 'da-footer', a.footer), confirm); dialog.append(inner); document.body.append(dialog);
    const key = 'duo-announcement-seen:' + a.id;
    let seen = false; try { seen = localStorage.getItem(key) === '1'; } catch { }
    function open() { if (!active() || dialog.open) return; dialog.showModal(); seen = true; try { localStorage.setItem(key, '1'); } catch { } }
    launch.addEventListener('click', open); close.addEventListener('click', () => dialog.close()); confirm.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); } });
    if (!seen) open();
    if (a.expiresAt) { const check = () => { if (!active()) { launch.hidden = true; launch.style.display = 'none'; if (dialog.open) dialog.close(); clearInterval(timer); } }; const timer = setInterval(check, 30000); }
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAnnouncements, { once: true }); else initAnnouncements();
