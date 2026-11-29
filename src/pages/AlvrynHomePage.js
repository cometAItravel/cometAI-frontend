/* eslint-disable no-unused-vars, react-hooks/exhaustive-deps */
import React, { useState, useEffect } from "react";
import { COMPANY_EMAIL, COMPANY_GMAIL_URL } from "../companyContact.js";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;500;600;700&family=Poiret+One&display=swap');
:root{--ink:#0a0a0a;--paper:#fff;--blue:#292826;--amber:#D9743C;--amber-line:rgba(217,116,60,.32);
--sans:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;--display:'Bricolage Grotesque',sans-serif;}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:var(--paper);color:var(--ink);font-family:var(--sans);max-width:100vw}
#panel-wrap{position:fixed;inset:0;z-index:100;pointer-events:none}
#panel-svg{width:100%;height:100%;display:block}
#wordmark-wrap{position:fixed;inset:0;z-index:101;display:flex;align-items:center;justify-content:center;pointer-events:none;
transition:transform 1.5s cubic-bezier(.65,0,.35,1);will-change:transform;transform:translateZ(0);backface-visibility:hidden}
#wordmark{font-weight:500;font-family:'Poiret One',sans-serif;letter-spacing:.14em;font-size:clamp(18px,3vw,25px);color:#fff;white-space:nowrap;
text-transform:uppercase;clip-path:inset(0 100% 0 0);transition:clip-path 4s linear}
#corner-icon{position:fixed;top:24px;left:28px;z-index:103;width:30px;height:30px;opacity:0;pointer-events:none;transition:opacity .5s ease}
#corner-icon.visible{opacity:1;pointer-events:auto;cursor:pointer}
#corner-icon svg{width:100%;height:100%}
.extract-clone{position:fixed;z-index:104;font-family:'Poiret One',sans-serif;font-weight:500;color:#fff;pointer-events:none;text-transform:uppercase;will-change:transform,opacity}
#corner-nav-trigger{position:fixed;top:0;left:0;width:220px;height:80px;z-index:99;opacity:0;pointer-events:none}
#corner-nav-trigger.active{pointer-events:auto}
#corner-nav-links{position:fixed;top:22px;left:70px;z-index:103;display:flex;align-items:center;gap:22px;opacity:0;pointer-events:none;transition:opacity .4s ease}
#corner-nav-links.active{opacity:1;pointer-events:auto}
#corner-nav-links button{font-family:var(--sans);font-size:12px;font-weight:500;color:rgba(10,10,10,.62);background:none;border:none;cursor:pointer;transition:color .25s;white-space:nowrap}
#corner-nav-links button:hover{color:var(--ink)}
#nav-trigger{position:fixed;top:0;left:0;right:0;height:130px;z-index:99;opacity:0;pointer-events:none}
#nav-links{position:fixed;top:0;left:0;right:0;z-index:102;display:flex;align-items:center;justify-content:center;pointer-events:none;opacity:0;transition:opacity .5s cubic-bezier(.16,1,.3,1)}
#nav-links.active{pointer-events:auto}
.nav-group{display:flex;align-items:center;gap:26px}
.nav-group button{font-family:var(--sans);font-size:12px;letter-spacing:.04em;color:rgba(255,255,255,.72);background:none;border:none;cursor:pointer;transition:color .25s;white-space:nowrap}
.nav-group button:hover{color:#fff}
.nav-spacer{width:150px;flex-shrink:0}
#greeting{position:fixed;inset:0;z-index:98;display:flex;align-items:center;justify-content:center;pointer-events:none;opacity:0;transition:opacity 1.4s cubic-bezier(.16,1,.3,1);background:#fff}
#greeting span{font-size:clamp(15px,1.6vw,18px);color:rgba(10,10,10,.55)}
#content{opacity:0;transition:opacity 1.3s cubic-bezier(.16,1,.3,1)}
#content.in{opacity:1}

.thesis{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:120px 6%}
.thesis h1{font-family:var(--display);font-weight:600;font-size:clamp(32px,5.4vw,64px);line-height:1.12;letter-spacing:-.02em;max-width:820px}
.thesis .sub{display:block;margin-top:20px;font-family:var(--display);font-weight:400;font-size:clamp(17px,2vw,22px);line-height:1.5;color:rgba(10,10,10,.5);letter-spacing:0;max-width:560px;margin-left:auto;margin-right:auto}
.hero-actions{margin-top:38px;display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
.btn{font-family:var(--sans);font-size:14px;font-weight:600;border-radius:100px;padding:14px 30px;cursor:pointer;text-decoration:none;display:inline-block;transition:transform .3s,background .3s,color .3s}
.btn.solid{background:var(--ink);color:#fff;border:1px solid var(--ink)}
.btn.solid:hover{background:var(--blue);transform:translateY(-2px)}
.btn.line{background:transparent;color:var(--ink);border:1px solid rgba(10,10,10,.25)}
.btn.line:hover{border-color:var(--ink);transform:translateY(-2px)}
.scroll-cue{margin-top:56px;width:14px;height:40px;border-radius:8px;border:1px solid rgba(10,10,10,.16);position:relative;opacity:0;transition:opacity 1s ease .4s}
.scroll-cue.in{opacity:1}
.scroll-cue .drip{position:absolute;left:50%;top:6px;width:4px;height:4px;border-radius:50%;background:rgba(10,10,10,.5);transform:translateX(-50%);animation:drip 1.8s cubic-bezier(.6,0,.4,1) infinite}
@keyframes drip{0%{top:6px;opacity:1}70%{top:26px;opacity:1}100%{top:26px;opacity:0}}
.motion-strip{height:130px;display:flex;align-items:center;overflow:hidden;border-top:1px solid rgba(10,10,10,.06);border-bottom:1px solid rgba(10,10,10,.06)}
.motion-track{display:flex;align-items:center;gap:64px;animation:marquee 48s linear infinite}
@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.glyph{flex-shrink:0;width:34px;height:34px;opacity:.45;animation:float 5s ease-in-out infinite}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}

.section{padding:130px 6%}
.inner{max-width:1080px;margin:0 auto}
.section h2{font-family:var(--display);font-weight:600;font-size:clamp(28px,3.6vw,46px);letter-spacing:-.015em;max-width:640px;margin-bottom:16px}
.section .lead{font-size:15px;line-height:1.7;color:rgba(10,10,10,.55);max-width:520px;margin-bottom:56px}
.service{display:grid;grid-template-columns:1fr 1.4fr;gap:40px;padding:34px 0;border-top:1px solid rgba(10,10,10,.1)}
.service:last-child{border-bottom:1px solid rgba(10,10,10,.1)}
.service h3{font-family:var(--display);font-weight:600;font-size:22px;letter-spacing:-.005em}
.service p{font-size:14.5px;line-height:1.75;color:rgba(10,10,10,.55)}
.service small{display:block;margin-top:12px;font-size:12.5px;color:rgba(10,10,10,.4)}
.process{background:var(--ink);color:#fff}
.process .lead{color:rgba(255,255,255,.55)}
.steps{display:grid;grid-template-columns:repeat(5,1fr);gap:28px;counter-reset:s}
.step{border-top:1px solid rgba(255,255,255,.2);padding-top:18px;counter-increment:s}
.step::before{content:counter(s);font-family:var(--display);font-size:13px;color:var(--amber);display:block;margin-bottom:12px}
.step b{display:block;font-family:var(--display);font-weight:600;font-size:16px;margin-bottom:8px}
.step span{font-size:13px;line-height:1.6;color:rgba(255,255,255,.5)}
.role{display:flex;justify-content:space-between;align-items:center;gap:24px;padding:30px 0;border-top:1px solid rgba(10,10,10,.12)}
.role:last-of-type{border-bottom:1px solid rgba(10,10,10,.12)}
.role h3{font-family:var(--display);font-weight:600;font-size:21px;margin-bottom:6px}
.role p{font-size:13.5px;color:rgba(10,10,10,.5);line-height:1.6;max-width:520px}
.role .meta{font-size:12px;color:rgba(10,10,10,.4);margin-top:8px}
.soon{font-size:12px;font-weight:600;color:var(--amber);border:1px solid var(--amber-line);border-radius:100px;padding:9px 18px;white-space:nowrap}
.careers-note{margin-top:28px;font-size:13.5px;color:rgba(10,10,10,.55);line-height:1.7;max-width:560px}
.careers-note a,.modal-body a{color:var(--ink)}
.about-q{font-family:var(--display);font-weight:500;font-size:clamp(24px,3.4vw,40px);line-height:1.3;letter-spacing:-.01em;max-width:820px}
.about-q+p{margin-top:22px;font-size:15px;line-height:1.75;color:rgba(10,10,10,.55);max-width:560px}
.contact{padding:20px 6% 160px}
.contact-inner{max-width:600px;margin:0 auto;border:1px solid rgba(10,10,10,.12);border-top:2px solid;border-image:linear-gradient(90deg,var(--blue),var(--amber)) 1;padding:56px 44px;text-align:center}
.contact h2{font-family:var(--display);font-weight:600;font-size:clamp(24px,3vw,34px);margin-bottom:14px;line-height:1.3}
.contact p{font-size:14.5px;line-height:1.7;color:rgba(10,10,10,.55);max-width:420px;margin:0 auto 30px}

footer{background:#292826;color:#fff;padding:90px 6% 46px}
.footer-inner{max-width:1200px;margin:0 auto}
.footer-word{font-family:var(--display);font-weight:700;text-transform:uppercase;font-size:clamp(48px,10vw,128px);letter-spacing:-.02em;line-height:.9;margin-bottom:60px}
.footer-cols{display:flex;justify-content:space-between;flex-wrap:wrap;gap:40px;margin-bottom:60px}
.footer-col{display:flex;flex-direction:column;gap:12px}
.footer-col .head{font-size:10px;letter-spacing:.18em;color:rgba(255,255,255,.32);margin-bottom:8px}
.footer-col a,.footer-col button{font-family:var(--sans);font-size:13px;color:rgba(255,255,255,.55);text-decoration:none;cursor:pointer;transition:color .25s;background:none;border:none;text-align:left;padding:0}
.footer-col a:hover,.footer-col button:hover{color:#fff}
.footer-bottom{border-top:1px solid rgba(255,255,255,.08);padding-top:28px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px}
.copy{font-size:11px;color:rgba(255,255,255,.28)}
#replay-btn{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);color:rgba(255,255,255,.7);font-size:12px;padding:9px 18px;border-radius:100px;cursor:pointer;transition:all .3s}
#replay-btn:hover{background:rgba(255,255,255,.12);color:#fff}
.modal-overlay{position:fixed;inset:0;z-index:200;background:rgba(10,10,10,.75);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:24px;animation:mf .3s ease both}
@keyframes mf{from{opacity:0}to{opacity:1}}
.modal-card{background:#fff;border-radius:4px;max-width:600px;width:100%;max-height:80vh;overflow-y:auto;padding:56px 48px;position:relative}
.modal-close{position:absolute;top:24px;right:24px;width:32px;height:32px;border-radius:50%;background:rgba(10,10,10,.05);border:none;cursor:pointer;color:rgba(10,10,10,.5);font-size:16px}
.modal-label{font-size:10px;font-weight:600;letter-spacing:.18em;color:var(--blue);margin-bottom:14px}
.modal-card h2{font-family:var(--display);font-weight:600;font-size:28px;margin-bottom:24px}
.modal-body{font-size:14px;line-height:1.85;color:rgba(10,10,10,.6);white-space:pre-line}

@media(max-width:860px){.section{padding:90px 6%}.steps{grid-template-columns:1fr 1fr}.service{grid-template-columns:1fr;gap:12px}}
@media(max-width:600px){
.thesis{padding:100px 6% 80px;min-height:90vh}.section{padding:70px 6%}.steps{grid-template-columns:1fr}
.role{flex-direction:column;align-items:flex-start;gap:14px}.contact-inner{padding:40px 24px}.contact{padding:10px 6% 100px}
.nav-group{gap:14px}.nav-group button{font-size:11px}.nav-spacer{width:100px!important}
#corner-nav-links{gap:12px;left:56px}#corner-nav-links button{font-size:11px}
.modal-card{padding:36px 24px;max-height:85vh}.modal-card h2{font-size:22px}.modal-close{top:16px;right:16px}}
@media(max-width:380px){.nav-group{gap:10px}#corner-nav-links{gap:8px;left:48px}}
@media(prefers-reduced-motion:reduce){.motion-track,.glyph,.drip{animation:none}}
`;

const MAINTENANCE_ENABLED = false;
const BYPASS_SECRET = "alvryn2026access";

export default function AlvrynHomePage() {
  const [modal, setModal] = useState(null);
  const [maintBypass, setMaintBypass] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("access") === BYPASS_SECRET) localStorage.setItem("alvryn_maint_bypass", "true");
    setMaintBypass(localStorage.getItem("alvryn_maint_bypass") === "true");
  }, []);
  const maintenanceActive = MAINTENANCE_ENABLED && !maintBypass;

  const ABOUT = `Alvryn Studio is a video editing studio for creators, personal brands and businesses. We turn raw footage into finished short-form and long-form videos, with a dedicated remote team and a quality check on every delivery.

Alvryn also builds other products: Alvryn Workforce, Alvryn Solace and Alvryn Go. They are listed in the footer.`;
  const PRIVACY = `Alvryn collects the details you send us when you enquire or apply, such as your name, email, links to your work and your message. We use them to reply to you and to assess applications. We do not sell them or share them with advertisers.

Footage and files you share with us for a project are used only to deliver that project and are handled under the terms agreed with you.

The website is hosted on Vercel. Google Fonts receives a browser request when fonts load. To access, correct or delete your details, write to ${COMPANY_EMAIL}.`;
  const TERMS = `Enquiries and applications are not offers or contracts. Sending one does not guarantee a project, a position or any payment.

Studio services, scope, pricing and timelines are agreed in writing before work begins. Freelance editors are engaged project by project as independent contractors, with no guaranteed volume of work.

Competition entries, when we run them, follow separate published rules.`;
  const CONTACT = `Project enquiries, editor applications and privacy requests: ${COMPANY_EMAIL}

Please do not send passwords or financial details in a first message.`;
  const MODAL_CONTENT = {
    about: { title: "About Alvryn Studio", body: ABOUT },
    privacy: { title: "Privacy Policy", body: PRIVACY },
    terms: { title: "Terms of Use", body: TERMS },
    contact: { title: "Contact", body: CONTACT },
  };

  function Modal({ id, onClose }) {
    const { title, body } = MODAL_CONTENT[id];
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-card" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
          <div className="modal-label">ALVRYN STUDIO</div>
          <h2>{title}</h2>
          <div className="modal-body">{body.split(COMPANY_EMAIL).map((part, i) => <React.Fragment key={i}>{i > 0 && <a href={COMPANY_GMAIL_URL} target="_blank" rel="noopener noreferrer">{COMPANY_EMAIL}</a>}{part}</React.Fragment>)}</div>
        </div>
      </div>
    );
  }

  useEffect(() => {
    document.title = "Alvryn Studio | Premium video editing for creators";
  }, []);

  useEffect(() => {
    if (maintenanceActive) return;
    const glyphSVGs = [
      '<svg viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" stroke-width="1.4"><path d="M4 16 C4 8, 12 4, 20 8"/></svg>',
      '<svg viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" stroke-width="1.4"><circle cx="12" cy="12" r="7"/></svg>',
      '<svg viewBox="0 0 24 24" fill="none" stroke="#D9743C" stroke-width="1.6"><circle cx="6" cy="18" r="1.6" fill="#D9743C"/><circle cx="18" cy="6" r="1.6" fill="#D9743C"/><path d="M6 18 L18 6" stroke-dasharray="1 4"/></svg>',
      '<svg viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" stroke-width="1.4"><line x1="4" y1="12" x2="20" y2="12"/></svg>',
      '<svg viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" stroke-width="1.4"><rect x="6" y="6" width="12" height="12" transform="rotate(45 12 12)"/></svg>',
      '<svg viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" stroke-width="1.4"><polygon points="9,6 18,12 9,18"/></svg>',
      '<svg viewBox="0 0 24 24" fill="none" stroke="#D9743C" stroke-width="1.5"><rect x="5" y="6" width="14" height="12" rx="1.5"/><path d="M5 10 L19 10"/></svg>',
      '<svg viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" stroke-width="1.4"><path d="M6 8 L18 8 M6 12 L18 12 M6 16 L13 16"/></svg>',
      '<svg viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" stroke-width="1.4"><polygon points="12,3 20,8 20,16 12,21 4,16 4,8"/></svg>'
    ];
    const track = document.getElementById('motion-track');
    if (track) {
      track.innerHTML = '';
      glyphSVGs.concat(glyphSVGs).forEach((svg, i) => {
        const d = document.createElement('div');
        d.className = 'glyph'; d.innerHTML = svg;
        d.style.animationDelay = (i % 7) * 0.6 + 's';
        track.appendChild(d);
      });
    }

    let panelPathEl, panelWrap, wordWrap, word, W, H, edgeH, dipH, dipHalfW, cx, initialPath, finalPath;
    let navArmed = false, extracted = false, settled = false;

    function panelPath(eh, dd, hw, width) {
      const c = cx;
      return "M 0 0 L " + width + " 0 L " + width + " " + eh + " L " + (c + hw) + " " + eh +
        " C " + (c + hw * 0.7) + " " + eh + ", " + (c + hw * 0.45) + " " + dd + ", " + (c + hw * 0.32) + " " + dd +
        " L " + (c - hw * 0.32) + " " + dd +
        " C " + (c - hw * 0.45) + " " + dd + ", " + (c - hw * 0.7) + " " + eh + ", " + (c - hw) + " " + eh + " L 0 " + eh + " Z";
    }
    const ease = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    let activeTween = null;
    function tweenPanel(from, to, duration, onDone) {
      if (activeTween) cancelAnimationFrame(activeTween);
      const start = performance.now();
      function frame(now) {
        const t = Math.min(1, (now - start) / duration), e = ease(t);
        panelPathEl.setAttribute('d', panelPath(
          from.edgeH + (to.edgeH - from.edgeH) * e,
          from.dipH + (to.dipH - from.dipH) * e,
          from.dipHalfW + (to.dipHalfW - from.dipHalfW) * e, to.width));
        if (t < 1) activeTween = requestAnimationFrame(frame);
        else { activeTween = null; if (onDone) onDone(); }
      }
      activeTween = requestAnimationFrame(frame);
    }

    function resetExtraction() {
      extracted = false;
      document.getElementById('corner-icon').classList.remove('visible');
      document.getElementById('corner-nav-trigger').classList.remove('active');
      document.getElementById('corner-nav-links').classList.remove('active');
      document.querySelectorAll('.extract-clone').forEach((el) => el.remove());
      panelWrap.style.opacity = '1'; wordWrap.style.opacity = '1'; panelWrap.style.pointerEvents = '';
      document.getElementById('nav-trigger').style.pointerEvents = 'auto';
    }

    function runIntro() {
      settled = false;
      panelPathEl = document.getElementById('panel-path');
      panelWrap = document.getElementById('panel-wrap');
      wordWrap = document.getElementById('wordmark-wrap');
      word = document.getElementById('wordmark');
      const content = document.getElementById('content');
      const greeting = document.getElementById('greeting');
      W = document.documentElement.clientWidth;
      H = (window.visualViewport && window.visualViewport.height) || window.innerHeight;
      edgeH = 6;
      dipH = Math.max(46, Math.min(0.062 * W, 62));
      dipHalfW = Math.max(90, Math.min(0.14 * W, 200, W * 0.42));
      cx = W / 2;
      initialPath = panelPath(H, H, dipHalfW, W);
      finalPath = panelPath(edgeH, dipH, dipHalfW, W);
      resetExtraction();
      if (activeTween) cancelAnimationFrame(activeTween);
      panelPathEl.setAttribute('d', initialPath);
      wordWrap.style.transition = 'none'; wordWrap.style.transform = 'translateY(0)';
      word.style.transition = 'none'; word.style.clipPath = 'inset(0 100% 0 0)';
      content.classList.remove('in');
      greeting.style.transition = 'none'; greeting.style.opacity = '0'; greeting.style.pointerEvents = 'none';
      document.getElementById('scroll-cue').classList.remove('in');
      window.scrollTo(0, 0);
      void wordWrap.offsetWidth;
      wordWrap.style.transition = 'transform 1.5s cubic-bezier(0.65,0,0.35,1)';
      const deltaY = dipH * 0.42 - H / 2;
      requestAnimationFrame(() => {
        word.style.transition = 'clip-path 1.5s cubic-bezier(0.3,0,0.6,1)';
        word.style.clipPath = 'inset(0 62% 0 0)';
      });
      setTimeout(() => {
        word.style.transition = 'clip-path 2.3s cubic-bezier(0.4,0,0.2,1)';
        word.style.clipPath = 'inset(0 0% 0 0)';
      }, 1550);
      const liftAt = 1550 + 2300 + 450, liftDuration = 1500;
      setTimeout(() => {
        tweenPanel({ edgeH: H, dipH: H, dipHalfW }, { edgeH, dipH, dipHalfW, width: W }, liftDuration);
        wordWrap.style.transform = 'translateY(' + deltaY + 'px)';
      }, liftAt);
      setTimeout(() => {
        greeting.style.transition = 'opacity 1.4s cubic-bezier(0.16,1,0.3,1)';
        armHoverNav(); showGreeting(); armExtractionOnScroll(); settled = true;
      }, liftAt + liftDuration + 250);
    }

    function armExtractionOnScroll() {
      function onScroll() {
        if (extracted) return;
        if (window.scrollY > window.innerHeight * 0.55) {
          extracted = true; window.removeEventListener('scroll', onScroll); runExtraction();
        }
      }
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    function runExtraction() {
      const aRect = word.querySelector('[data-letter="A"]').getBoundingClientRect();
      const yRect = word.querySelector('[data-letter="Y"]').getBoundingClientRect();
      const fontSize = parseFloat(getComputedStyle(word).fontSize);
      const tx = 43, ty = 39;
      function makeClone(rect, text) {
        const el = document.createElement('div');
        el.className = 'extract-clone'; el.textContent = text;
        el.style.left = rect.left + 'px'; el.style.top = rect.top + 'px';
        el.style.fontSize = fontSize + 'px'; el.style.transform = 'translate(0,0) scale(1)';
        el.style.transformOrigin = 'top left'; el.style.opacity = '1';
        document.body.appendChild(el); return el;
      }
      const cA = makeClone(aRect, 'A'), cY = makeClone(yRect, 'Y');
      requestAnimationFrame(() => {
        const tr = 'transform 1.1s cubic-bezier(0.5,0,0.15,1), opacity 0.3s ease 0.85s';
        cA.style.transition = tr; cY.style.transition = tr;
        cA.style.transform = 'translate(' + (tx - (aRect.left + aRect.width / 2)) + 'px,' + (ty - (aRect.top + aRect.height / 2)) + 'px) scale(0.5)';
        cY.style.transform = 'translate(' + (tx - (yRect.left + yRect.width / 2)) + 'px,' + (ty - (yRect.top + yRect.height / 2)) + 'px) scale(0.5)';
        cA.style.opacity = '0'; cY.style.opacity = '0';
      });
      setTimeout(() => document.getElementById('corner-icon').classList.add('visible'), 950);
      setTimeout(() => { cA.remove(); cY.remove(); armCornerNav(); }, 1250);
    }

    function armCornerNav() {
      const trigger = document.getElementById('corner-nav-trigger');
      const links = document.getElementById('corner-nav-links');
      trigger.classList.add('active');
      const open = () => links.classList.add('active');
      const close = (e) => { if (e && links.contains(e.relatedTarget)) return; links.classList.remove('active'); };
      trigger.addEventListener('mouseenter', open);
      trigger.addEventListener('mouseleave', close);
      links.addEventListener('mouseleave', (e) => { if (trigger.contains(e.relatedTarget)) return; links.classList.remove('active'); });
      let tapOpen = false;
      trigger.addEventListener('click', () => { tapOpen = !tapOpen; if (tapOpen) open(); else close(); });
    }

    function armHoverNav() {
      if (navArmed) return;
      navArmed = true;
      const trigger = document.getElementById('nav-trigger');
      const navLinks = document.getElementById('nav-links');
      trigger.style.pointerEvents = 'auto';
      const hoverHalfW = Math.min(0.30 * W, 420, W * 0.44);
      const hoverDipH = dipH + 4;
      navLinks.style.height = hoverDipH + 'px';
      document.querySelector('.nav-spacer').style.width = (word.getBoundingClientRect().width + 56) + 'px';
      function openNav() {
        tweenPanel({ edgeH, dipH, dipHalfW }, { edgeH, dipH: hoverDipH, dipHalfW: hoverHalfW, width: W }, 400);
        navLinks.classList.add('active'); navLinks.style.opacity = '1';
      }
      function closeNav() {
        tweenPanel({ edgeH, dipH: hoverDipH, dipHalfW: hoverHalfW }, { edgeH, dipH, dipHalfW, width: W }, 350);
        navLinks.classList.remove('active'); navLinks.style.opacity = '0';
      }
      trigger.addEventListener('mouseenter', openNav);
      trigger.addEventListener('mouseleave', (e) => { if (navLinks.contains(e.relatedTarget)) return; closeNav(); });
      navLinks.addEventListener('mouseleave', (e) => { if (trigger.contains(e.relatedTarget)) return; closeNav(); });
      let isOpen = false;
      trigger.addEventListener('click', () => { isOpen = !isOpen; if (isOpen) openNav(); else closeNav(); });
    }

    function showGreeting() {
      const h = new Date().getHours();
      const text = h < 5 ? "It's very late where you are." : h < 8 ? "Early start today." : h < 12 ? "Good morning." :
        h < 17 ? "Good afternoon." : h < 21 ? "Good evening." : "It's late where you are.";
      const greeting = document.getElementById('greeting');
      document.getElementById('greeting-text').textContent = text;
      greeting.style.opacity = '1';
      setTimeout(() => { greeting.style.opacity = '0'; greeting.style.pointerEvents = 'none'; }, 2600);
      setTimeout(() => {
        document.getElementById('content').classList.add('in');
        setTimeout(() => document.getElementById('scroll-cue').classList.add('in'), 600);
      }, 2600 + 1000 - 300);
    }

    const replayBtn = document.getElementById('replay-btn');
    replayBtn?.addEventListener('click', runIntro);
    const startTimer = setTimeout(runIntro, 200);

    let resizeTimer;
    function handleResize() {
      if (!settled || !panelPathEl || !wordWrap || !word) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (activeTween) cancelAnimationFrame(activeTween);
        W = document.documentElement.clientWidth;
        H = (window.visualViewport && window.visualViewport.height) || window.innerHeight;
        dipH = Math.max(46, Math.min(0.062 * W, 62));
        dipHalfW = Math.max(90, Math.min(0.14 * W, 200, W * 0.42));
        cx = W / 2;
        panelPathEl.setAttribute('d', panelPath(edgeH, dipH, dipHalfW, W));
        wordWrap.style.transition = 'none';
        wordWrap.style.transform = 'translateY(' + (dipH * 0.42 - H / 2) + 'px)';
      }, 150);
    }
    window.addEventListener('resize', handleResize);
    if (window.visualViewport) window.visualViewport.addEventListener('resize', handleResize);
    return () => {
      replayBtn?.removeEventListener('click', runIntro);
      clearTimeout(startTimer); clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      if (window.visualViewport) window.visualViewport.removeEventListener('resize', handleResize);
    };
  }, [maintenanceActive]);

  const scrollToId = (id) => {
    if (id === 'top') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  if (maintenanceActive) {
    return (
      <div style={{ position: "fixed", inset: 0, background: "#fff", color: "#0a0a0a", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 24, fontFamily: "-apple-system, sans-serif" }}>
        <div style={{ fontWeight: 300, fontSize: "clamp(26px,5vw,44px)", marginBottom: 16 }}>We're currently down for maintenance.</div>
        <p style={{ fontSize: 14, opacity: 0.5 }}>Please check back soon.</p>
      </div>
    );
  }

  const navItems = [['top', 'Home'], ['services', 'Services'], ['careers', 'Careers'], ['about', 'About'], ['contact', 'Contact']];

  return (
    <>
      <style>{CSS}</style>
      {modal && <Modal id={modal} onClose={() => setModal(null)} />}

      <div id="panel-wrap"><svg id="panel-svg"><path id="panel-path" fill="#0a0a0a"></path></svg></div>
      <div id="wordmark-wrap">
        <div id="wordmark">
          <span data-letter="A">A</span><span data-letter="L">L</span><span data-letter="V">V</span><span data-letter="R">R</span><span data-letter="Y">Y</span><span data-letter="N">N</span>
        </div>
      </div>

      <div id="corner-icon" onClick={() => scrollToId('top')}>
        <svg viewBox="0 0 100 100"><path fill="#0a0a0a" d="M 26,82 C 30,64 36,38 45,20 C 47,15 51,15 54,19 C 60,28 66,42 70,54 C 74,60 78,58 82,58 C 84,58 85,60 85,64 C 85,70 83,73 78,73 C 74,73 70,72 66,70 C 62,68 58,62 55,54 C 52,46 50,40 48,30 C 47,26 45,24 43,25 C 38,30 33,42 30,56 C 28,64 27,72 26,82 Z"/></svg>
      </div>
      <div id="corner-nav-trigger"></div>
      <div id="corner-nav-links">
        {navItems.map(([id, label]) => <button key={id} onClick={() => scrollToId(id)}>{label}</button>)}
      </div>

      <div id="nav-trigger"></div>
      <div id="nav-links">
        <div className="nav-group">{navItems.slice(0, 2).map(([id, label]) => <button key={id} onClick={() => scrollToId(id)}>{label}</button>)}</div>
        <div className="nav-spacer"></div>
        <div className="nav-group">{navItems.slice(2).map(([id, label]) => <button key={id} onClick={() => scrollToId(id)}>{label}</button>)}</div>
      </div>

      <div id="greeting"><span id="greeting-text"></span></div>

      <div id="content">
        <section className="thesis">
          <h1>Your footage, edited to a standard.</h1>
          <span className="sub">Alvryn Studio turns raw footage into finished Reels, Shorts and YouTube videos, with a dedicated remote team and a quality check on every delivery.</span>
          <div className="hero-actions">
            <a className="btn solid" href={COMPANY_GMAIL_URL} target="_blank" rel="noopener noreferrer">Start a project</a>
            <button className="btn line" onClick={() => scrollToId('careers')}>Careers for editors</button>
          </div>
          <div className="scroll-cue" id="scroll-cue"><div className="drip"></div></div>
        </section>

        <div className="motion-strip"><div className="motion-track" id="motion-track"></div></div>

        <section className="section" id="services">
          <div className="inner">
            <h2>What we edit</h2>
            <p className="lead">One team for short-form and long-form, so a single recording can become a full video and the clips that promote it.</p>
            <div className="service"><h3>Short-form</h3><div><p>Instagram Reels, YouTube Shorts and TikTok. Tight cuts, animated captions, sound design and platform-ready exports.</p><small>One master edit exports to all three platforms.</small></div></div>
            <div className="service"><h3>Long-form</h3><div><p>YouTube videos, podcasts, interviews and talking-head content. Story structure, multi-camera cuts, audio cleanup, colour and graphics.</p></div></div>
            <div className="service"><h3>Repurposing</h3><div><p>We cut a finished long video into short clips you can post across platforms, so your footage works harder.</p></div></div>
          </div>
        </section>

        <section className="section process" id="process">
          <div className="inner">
            <h2>How a project runs</h2>
            <p className="lead">The same steps every time, so you never have to chase us.</p>
            <div className="steps">
              <div className="step"><b>Brief</b><span>We learn your brand, references and goals.</span></div>
              <div className="step"><b>Footage</b><span>You share raw files through a shared link.</span></div>
              <div className="step"><b>Edit</b><span>An editor matched to your style makes the cut.</span></div>
              <div className="step"><b>Quality check</b><span>We review audio, captions and formatting before you see it.</span></div>
              <div className="step"><b>Delivery</b><span>You review, request revisions, and get the final files.</span></div>
            </div>
          </div>
        </section>

        <section className="section" id="careers">
          <div className="inner">
            <h2>Careers</h2>
            <p className="lead">We are building a network of video editors. Work is freelance and project by project, with no guaranteed volume.</p>
            <div className="role"><div><h3>Video Editor, Open Call</h3><p>Short-form and long-form editors. Apply with your portfolio and we review every application.</p><div className="meta">Remote · Freelance · Global</div></div><span className="soon">Opening soon</span></div>
            <div className="role"><div><h3>Alvryn Edit Challenge</h3><p>Edit the same footage as editors around the world. We pick ten finalists, the public votes, and five editors get an invitation to join.</p><div className="meta">Remote · Open competition · Global</div></div><span className="soon">Opening soon</span></div>
            <p className="careers-note">Applications open here first. Questions meanwhile: <a href={COMPANY_GMAIL_URL} target="_blank" rel="noopener noreferrer">{COMPANY_EMAIL}</a></p>
          </div>
        </section>

        <section className="section" id="about" style={{ paddingTop: 0 }}>
          <div className="inner">
            <p className="about-q">We are a small studio that cares about the details: the cut on the beat, the caption that reads cleanly, the file that arrives on time.</p>
            <p>Alvryn Studio is part of Alvryn, which also builds other products.</p>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-inner">
            <h2>Tell us about your videos</h2>
            <p>Send a link to your channel and how many videos you post each month. We will reply with how we would work with you.</p>
            <a className="btn solid" href={COMPANY_GMAIL_URL} target="_blank" rel="noopener noreferrer">Start a project</a>
          </div>
        </section>

        <footer>
          <div className="footer-inner">
            <div className="footer-word">ALVRYN</div>
            <div className="footer-cols">
              <div className="footer-col">
                <div className="head">STUDIO</div>
                <button onClick={() => scrollToId('services')}>Services</button>
                <button onClick={() => scrollToId('careers')}>Careers</button>
                <button onClick={() => scrollToId('contact')}>Start a project</button>
              </div>
              <div className="footer-col">
                <div className="head">OTHER PRODUCTS</div>
                <a href="https://workforce.alvryn.in">Alvryn Workforce</a>
                <a href="https://solace.alvryn.in">Alvryn Solace</a>
                <a href="/go">Alvryn Go</a>
              </div>
              <div className="footer-col">
                <div className="head">COMPANY</div>
                <button onClick={() => setModal('about')}>About</button>
                <button onClick={() => setModal('privacy')}>Privacy Policy</button>
                <button onClick={() => setModal('terms')}>Terms of Use</button>
                <a href={COMPANY_GMAIL_URL} target="_blank" rel="noopener noreferrer">{COMPANY_EMAIL}</a>
              </div>
            </div>
            <div className="footer-bottom">
              <div className="copy">© Alvryn Technologies. All rights reserved.</div>
              <button id="replay-btn">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>
                Replay intro
              </button>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}