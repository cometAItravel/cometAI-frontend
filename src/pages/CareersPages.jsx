import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const API = "https://alvryn-studio-backend.onrender.com";
const PAY_NOTE = "These are starting amounts, not guarantees. Pay can be higher for longer, more complex or more demanding projects, and for heavier workloads.";
const YEARS = ["Less than 1 year", "1–2 years", "3–5 years", "5+ years"];
const HOURS = ["Under 10 hours", "10–20 hours", "20–35 hours", "35+ hours"];
const t = (key, label, req = true, ph = "") => ({ key, label, type: "text", req, ph });
const ta = (key, label, req = true, ph = "") => ({ key, label, type: "textarea", req, ph });
const sel = (key, label, opts, req = true) => ({ key, label, type: "select", opts, req });
const multi = (key, label, opts, req = true) => ({ key, label, type: "multi", opts, req });

const CORE = [
  [t("firstName", "First name"), t("lastName", "Last name")],
  [{ key: "email", label: "Email", type: "email", req: true }, { key: "whatsapp", label: "WhatsApp number", type: "tel", req: true, ph: "+91" }],
  [t("city", "City"), t("state", "State")],
  [{ key: "age", label: "Your age (18 or older)", type: "number", req: true, ph: "18 or older" }, t("languages", "Languages you can work in", true, "e.g. English, Hindi")],
  [{ key: "portfolioUrl", label: "Portfolio or showreel link", type: "url", req: true, ph: "https://" }],
  [ta("sampleLinks", "Your 2–3 best samples, one for each level you are applying for", true, "One link per line, with a note on which level it shows")],
  [sel("years", "Experience in this kind of work", YEARS), sel("weeklyHours", "Hours you can give each week", HOURS)],
  [sel("startWhen", "When could you start?", ["Immediately", "Within 1 week", "Within 2 weeks", "Within a month"]), sel("withClients", "Have you worked with paying clients?", ["Never", "A few times", "Regularly"])],
];
const WHY = ta("whyAlvryn", "Why Alvryn, and what do you want from this work?", true, "A few honest sentences");

const SKILLS_STD_SHORT = ["Pick the strongest moments from raw footage", "Build a clear hook and a simple story", "Clean cuts, tight pacing and no dead space", "Accurate, readable captions", "Basic text and graphics", "Basic audio balance and colour correction", "Platform-ready exports"];
const SKILLS_ADV_SHORT = ["Professional storytelling and narrative structure", "Hook development and engaging opening", "Advanced cuts, transitions and pacing", "Animated captions and kinetic typography", "Custom motion graphics within the agreed scope", "B-roll selection and integration", "Sound effects and sound design", "Audio cuts, cleanup, mixing and balancing", "Colour correction and creative colour grading", "Visual effects and compositing appropriate to the edit", "Professional finishing and exports"];

const ROLES = [
  { slug: "short-form-editor", n: "01", group: "Editing", title: "Short-Form Video Editor", line: "Reels, Shorts and TikToks that hold attention.", from: "₹1,080",
    intro: "You turn raw footage into short vertical videos for creators and brands. Repurposing works like this: a client sends one long recording, say 30 minutes. We make the long edit, say 10 minutes, and cut short clips from it. Each clip is its own job and is priced by level.",
    tracks: [
      { id: "Standard Short-Form", rate: "from ₹1,080 per video", scope: "Finished video up to 60 seconds from up to 10 minutes of raw footage.", skills: SKILLS_STD_SHORT },
      { id: "Advanced Short-Form", rate: "from ₹1,980 per video", scope: "Finished video up to 90 seconds from up to 15 minutes of raw footage.", skills: SKILLS_ADV_SHORT },
      { id: "Repurposed Clip, Standard", rate: "from ₹1,080 per clip", scope: "One clip up to 60 seconds, cut from a longer recording. Treated exactly like Standard Short-Form editing, with the same quality bar and the same skills.", skills: ["Find the clip-worthy moment in a long recording", ...SKILLS_STD_SHORT] },
      { id: "Repurposed Clip, Advanced", rate: "from ₹1,980 per clip", scope: "One clip up to 90 seconds, cut from a longer recording. Treated exactly like Advanced Short-Form editing, with the same quality bar and the same skills.", skills: ["Find the clip-worthy moment in a long recording", ...SKILLS_ADV_SHORT] },
    ],
    extra: [multi("contentTypes", "Content you have edited", ["Talking-head", "Podcast clips", "Vlogs", "Educational", "Business / brand", "Fitness", "Gaming", "Finance / tech", "Fashion / lifestyle", "Ads"]),
      multi("strengths", "Your strongest skills", ["Hooks", "Fast pacing", "Animated captions", "Sound design", "Colour", "Motion graphics", "Storytelling", "B-roll"]),
      t("software", "Editing software", true, "e.g. Premiere Pro, CapCut, DaVinci Resolve"), t("captionTools", "How do you make captions?", true, "Tool or method"),
      sel("shortsPerWeek", "Short videos you can finish in a week", ["5–10", "10–20", "20–40", "40+"]), sel("turnaround", "Time to finish a standard short from 10 minutes of footage", ["Same day", "Within 24 hours", "Within 48 hours", "Within 72 hours"]),
      t("specs", "Your computer (RAM, GPU) and internet speed", true), WHY] },
  { slug: "long-form-editor", n: "02", group: "Editing", title: "Long-Form Video Editor", line: "YouTube videos, podcasts and interviews with a real story.", from: "₹5,850",
    intro: "You edit longer videos such as YouTube videos, podcast episodes, interviews and educational content. Some long edits are later cut into short clips by the short-form team.",
    tracks: [
      { id: "Standard Long-Form", rate: "from ₹5,850 per video", scope: "Finished video of about 5–10 minutes from up to 45 minutes of raw footage.", skills: ["Organise footage and build a coherent narrative", "Remove unnecessary sections and manage pacing", "Use supplied or approved B-roll, images and graphics", "Titles and lower thirds", "Dialogue cleanup and balance", "Basic colour correction and continuity", "Agreed exports"] },
      { id: "Advanced Long-Form", rate: "from ₹10,800 per video", scope: "Finished video up to about 20 minutes from up to 90 minutes of raw footage.", skills: ["More involved storytelling and restructuring", "Richer visual sequences and custom graphics", "Multi-camera editing", "Advanced audio treatment", "Colour treatment and finishing", "Consistent style across a series"] },
    ],
    extra: [multi("contentTypes", "Content you have edited", ["YouTube", "Podcasts", "Interviews", "Educational", "Documentary", "Corporate", "Events"]),
      multi("strengths", "Your strongest skills", ["Storytelling", "Audio cleanup", "Colour", "Motion graphics", "Multi-cam", "B-roll", "Titles and graphics"]),
      t("software", "Editing software", true), sel("longestVideo", "Longest finished video you have edited", ["Up to 10 min", "10–20 min", "20–40 min", "40+ min"]),
      sel("maxRaw", "Raw footage you can handle in one project", ["Up to 45 min", "Up to 90 min", "2 hours or more"]), sel("longPerMonth", "Long videos you can finish in a month", ["2–4", "5–8", "9–15", "15+"]),
      sel("turnaround", "Time to finish a standard 8-minute edit", ["2 days", "3–4 days", "5–7 days"]), t("specs", "Your computer (RAM, GPU) and internet speed", true), WHY] },
  { slug: "motion-graphics-designer", n: "03", group: "Specialists", title: "Motion Graphics Designer", line: "Animation, explainers and effects beyond normal edits.", from: "Per project",
    intro: "You handle specialist visual work that goes beyond normal editing overlays. Each project comes with a written brief, references, duration, assets and a deadline.",
    tracks: [{ id: "Motion Graphics & Animation", rate: "project-based, agreed before each project", scope: "Priced by duration, complexity, assets and hours.", skills: ["Kinetic typography systems", "Animated diagrams and infographic sequences", "Explainers and product or logo animation", "2D and 3D animation, VFX and compositing", "Preview renders for review", "Agreed revisions and final exports"] }],
    extra: [multi("tools", "Tools you use", ["After Effects", "Blender", "Cinema 4D", "DaVinci Fusion", "Premiere Pro", "Cavalry", "Other"]),
      multi("workTypes", "Work you have done", ["Kinetic typography", "Explainers", "Logo animation", "3D product animation", "Infographics", "VFX / compositing", "Lower thirds / templates"]),
      t("reelUrl", "Link to your motion reel", true, "https://"), t("timeFor30s", "How long does a 30-second animation usually take you?", true), t("renderSpecs", "Your computer (RAM, GPU) used for rendering", true), WHY] },
  { slug: "thumbnail-graphic-designer", n: "04", group: "Specialists", title: "Thumbnail & Graphic Designer", line: "Thumbnails, covers and graphics people click on.", from: "₹450",
    intro: "You design YouTube thumbnails, podcast covers, social graphics, carousels and title cards from a brand brief. You check spelling, legibility and safe margins before every handoff.",
    tracks: [
      { id: "YouTube Thumbnail", rate: "from ₹630 per thumbnail", scope: "One thumbnail at the agreed size and format.", skills: ["Strong, readable thumbnail compositions", "Follow brand references and the client's style", "Check spelling, legibility and safe margins", "Export in the agreed sizes and formats"] },
      { id: "Podcast Cover", rate: "from ₹1,080 per cover", scope: "One cover design at the agreed sizes.", skills: ["Cover designs that still read well at small sizes", "Follow brand references and platform sizes", "Check spelling, legibility and safe margins"] },
      { id: "Social Graphic", rate: "from ₹450 per graphic", scope: "One social graphic. Carousels and title cards are agreed per project.", skills: ["Social posts, carousels and title cards", "Follow brand colours, fonts and tone", "Check spelling, legibility and safe margins"] }],
    extra: [multi("tools", "Tools you use", ["Photoshop", "Illustrator", "Figma", "Canva", "Photopea", "Other"]),
      multi("designTypes", "Designs you have made", ["YouTube thumbnails", "Podcast covers", "Social posts", "Carousels", "Title cards", "Presentations"]),
      sel("perDay", "Designs you can finish in a day", ["1–3", "4–8", "9–15", "15+"]), t("niches", "Niches you have designed for", true, "e.g. finance, gaming, fitness"), WHY] },
  { slug: "audio-engineer-sound-designer", n: "05", group: "Specialists", title: "Audio Engineer & Sound Designer", line: "Clean dialogue, mixing and sound design.", from: "Per project",
    intro: "Basic cleanup is part of normal editing. You come in when audio needs real specialist work, such as rescuing a bad recording, detailed sound design or a full mix.",
    tracks: [{ id: "Audio & Sound Design", rate: "project-based, agreed before each project", scope: "Priced by duration, number of tracks and recording quality.", skills: ["Dialogue restoration and noise removal", "Podcast audio editing", "Mixing and mastering", "Sound design and effects", "Voice-over integration", "Delivery in the agreed format and loudness"] }],
    extra: [multi("tools", "Tools you use", ["Adobe Audition", "Pro Tools", "Reaper", "Logic Pro", "iZotope RX", "DaVinci Fairlight", "Other"]),
      multi("workTypes", "Work you have done", ["Dialogue cleanup", "Noise removal", "Podcast editing", "Mixing / mastering", "Sound design", "Voice-over integration"]),
      t("listening", "Your listening setup", true, "Headphones, monitors, room"), sel("podcastTurn", "Time to clean and mix a 30-minute podcast episode", ["Same day", "1–2 days", "3+ days"]), WHY] },
  { slug: "production-operations-manager", n: "06", group: "Operations", title: "Production Operations Manager", line: "Keep every project moving and every deadline honest.", from: "Agreed on selection",
    intro: "You run day-to-day production after a client project is approved: assign editors, track deadlines, organise quality checks, route revisions and confirm delivery files. You do not change scope, quote prices or promise unapproved deadlines.",
    tracks: [{ id: "Production Operations", rate: "work-based pay, agreed on selection", scope: "Paid for the coordination work you complete.", skills: ["Turn an approved scope into tasks and deadlines", "Assign the right editor and check capacity", "Follow up on handoffs and flag risks early", "Organise internal quality review", "Consolidate client feedback and route revisions", "Confirm final files and update project records"] }],
    extra: [multi("tools", "Tools you have used", ["Trello", "Notion", "Asana", "ClickUp", "Slack", "Google Sheets", "Frame.io"]),
      sel("teamSize", "People you have coordinated before", ["None", "1–5", "6–15", "15+"]), sel("videoKnowledge", "Your video knowledge", ["None", "Basic", "I can judge edit quality"]),
      sel("usOverlap", "Can you be reachable in US evening hours (India night) when needed?", ["Yes", "Sometimes", "No"]),
      ta("example", "Describe a time you kept several people on a deadline", true), ta("scenario", "An editor says they will miss a delivery by 2 hours. What do you do?", true), WHY] },
];
const GLANCE = { "short-form-editor": "From ₹1,080 per video", "long-form-editor": "From ₹5,850 per video", "motion-graphics-designer": "Project-based, agreed before each project",
  "thumbnail-graphic-designer": "₹450 to ₹1,080 per design, depending on the type", "audio-engineer-sound-designer": "Project-based, agreed before each project", "production-operations-manager": "Work-based, agreed on selection" };
const GROUPS = ["Editing", "Specialists", "Operations"];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;500;600;700&family=Poiret+One&display=swap');
.cp{--ink:#0a0a0a;--paper:#F4F2ED;--alt:#E9E5DC;--amber:#D9743C;min-height:100vh;background:var(--paper);color:var(--ink);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;line-height:1.65}
.cp *{box-sizing:border-box}.cp h1,.cp h2,.cp h3,.cp p,.cp ul{margin:0}.cp ::selection{background:#DDD5C9}
.cp-head{position:sticky;top:0;z-index:50;background:var(--paper);display:flex;justify-content:space-between;align-items:center;padding:24px max(6vw,24px);border-bottom:1px solid rgba(10,10,10,.1)}
.cp-mark{font-family:'Poiret One',sans-serif;text-transform:uppercase;font-size:26px;letter-spacing:.1em;text-decoration:none;color:var(--ink)}
.cp-back{font-size:13px;color:rgba(10,10,10,.6);text-decoration:none}
.cp-w{max-width:1100px;margin:0 auto;padding:0 max(6vw,24px)}
.cp-eye{font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:rgba(10,10,10,.5)}
.cp h1{font-family:'Bricolage Grotesque',sans-serif;font-weight:600;font-size:clamp(36px,6vw,72px);letter-spacing:-.025em;line-height:1.05;margin:16px 0}
.cp-lead{font-size:16px;color:rgba(10,10,10,.65);max-width:600px}
.cp-hero{padding:90px 0 50px}
.cp-group{margin-top:44px}.cp-group>.cp-eye{padding-bottom:12px}
.cp-row{display:grid;grid-template-columns:56px 1fr auto;gap:24px;align-items:center;padding:28px 0;border-top:1px solid rgba(10,10,10,.14);text-decoration:none;color:var(--ink);transition:padding .3s}
.cp-row:last-child{border-bottom:1px solid rgba(10,10,10,.14)}.cp-row:hover{padding-left:14px}
.cp-n{font-family:'Bricolage Grotesque',sans-serif;font-size:14px;color:var(--amber)}
.cp-row h3{font-family:'Bricolage Grotesque',sans-serif;font-weight:600;font-size:clamp(22px,3vw,32px);letter-spacing:-.01em}
.cp-row p{font-size:14px;color:rgba(10,10,10,.6);margin-top:4px}
.cp-chip{font-size:12px;font-weight:600;border:1px solid rgba(10,10,10,.2);border-radius:100px;padding:7px 14px;white-space:nowrap}
.cp-open{color:var(--amber);border-color:rgba(217,116,60,.4);margin-left:8px}
.cp-note{margin:56px 0 100px;padding:28px;background:var(--alt);border-radius:8px;font-size:14px;color:rgba(10,10,10,.7)}
.cp-grid{display:grid;grid-template-columns:1fr 300px;gap:60px;align-items:start}
.cp-side{position:sticky;top:100px;background:#fff;border:1px solid rgba(10,10,10,.12);border-radius:10px;padding:26px;margin-top:30px}
.cp-side dl{margin:16px 0}.cp-side dt{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:rgba(10,10,10,.45);margin-top:14px}.cp-side dd{margin:2px 0 0;font-size:14px}
.cp-btn{font:600 14px -apple-system,sans-serif;background:var(--ink);color:#fff;border:1px solid var(--ink);border-radius:100px;padding:14px 28px;cursor:pointer;text-decoration:none;display:inline-block;text-align:center}
.cp-btn:hover{background:#292826}.cp-btn:disabled{opacity:.5;cursor:not-allowed}.cp-side .cp-btn{width:100%}
.cp-sec{padding:40px 0;border-top:1px solid rgba(10,10,10,.12)}.cp-sec h2{font-family:'Bricolage Grotesque',sans-serif;font-weight:600;font-size:26px;margin-bottom:14px}
.cp-sec p,.cp-sec li{font-size:15px;color:rgba(10,10,10,.7)}.cp-sec p+p{margin-top:12px}
.cp-sec ul{padding-left:20px;display:grid;gap:8px}
.cp-hard li::marker{color:var(--amber)}.cp-good{background:var(--alt);padding:34px;border-radius:10px;border:0;margin-top:30px}
.cp-track{border:1px solid rgba(10,10,10,.14);border-radius:10px;padding:22px;margin-bottom:14px;background:rgba(255,255,255,.5)}
.cp-track h3{font-family:'Bricolage Grotesque',sans-serif;font-size:19px;font-weight:600}.cp-track .r{font-size:13px;color:var(--amber);font-weight:600;margin:4px 0}.cp-track .s{font-size:13px;color:rgba(10,10,10,.55);margin-bottom:10px}
.cp-table{width:100%;border-collapse:collapse;font-size:14px;margin-top:8px}.cp-table td{padding:11px 0;border-top:1px solid rgba(10,10,10,.12);vertical-align:top}.cp-table td:last-child{text-align:right;color:rgba(10,10,10,.65);padding-left:20px}
.cp-form{scroll-margin-top:80px;background:var(--alt);padding:50px 0 90px;margin-top:40px}
.cp-steps{display:flex;gap:12px;flex-wrap:wrap;margin:14px 0 26px}.cp-steps span{font-size:12px;font-weight:600;border:1px solid rgba(10,10,10,.25);border-radius:100px;padding:6px 14px}
.cp-agree{background:#fff;border:1px solid rgba(10,10,10,.14);border-radius:10px;padding:20px;margin-bottom:24px}
.cp-form form,.cp-form fieldset{display:grid;gap:18px;border:0;padding:0;margin:0;min-width:0}
.cp-r2{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.cp label{display:grid;gap:7px;font-size:13px;font-weight:500}
.cp input[type=text],.cp input[type=email],.cp input[type=url],.cp input[type=tel],.cp textarea,.cp select{font:inherit;font-size:14px;width:100%;border:1px solid rgba(10,10,10,.22);border-radius:6px;padding:12px;background:#fff;color:var(--ink);min-height:46px}
.cp textarea{min-height:100px;resize:vertical}.cp fieldset:disabled{opacity:.45}
.cp :focus-visible{outline:3px solid var(--amber);outline-offset:2px}
.cp-pills{display:flex;flex-wrap:wrap;gap:8px}.cp-pill{display:inline-flex!important;align-items:center;gap:8px;font-weight:400!important;border:1px solid rgba(10,10,10,.22);border-radius:100px;padding:8px 14px;background:#fff;cursor:pointer;grid-template-columns:none}
.cp-pill input{width:auto;min-height:0}.cp-pill.on{border-color:var(--ink);background:#F4F2ED}
.cp-err{border:1px solid #e4c9b8;background:#fff7f0;color:#853d20;padding:12px 16px;border-radius:6px;font-size:13px}
.cp-ok{background:#fff;border-radius:10px;padding:40px}.cp-ok h3{font-family:'Bricolage Grotesque',sans-serif;font-size:26px;margin-bottom:10px}
.cp-hp{position:absolute;left:-9999px;height:0;overflow:hidden}
@media(max-width:860px){.cp-grid{grid-template-columns:1fr;gap:0}.cp-side{position:static;margin-top:0;margin-bottom:10px}}
@media(max-width:640px){.cp-row{grid-template-columns:36px 1fr;gap:12px}.cp-row .cp-chip{grid-column:2;justify-self:start}.cp-r2{grid-template-columns:1fr}.cp-hero{padding:56px 0 30px}}
`;

function Shell({ children }) {
  return (<div className="cp"><style>{CSS}</style>
    <header className="cp-head"><a className="cp-mark" href="/">Alvryn</a><a className="cp-back" href="/careers">All roles</a></header>{children}</div>);
}

function Index() {
  useEffect(() => { document.title = "Careers | Alvryn Studio"; window.scrollTo(0, 0); }, []);
  return (<Shell><div className="cp-w">
    <section className="cp-hero"><p className="cp-eye">Alvryn Studio · Careers</p>
      <h1>Work with Alvryn.</h1>
      <p className="cp-lead">Six roles are open to editors and creatives in India. We will tell you the hard parts first, because you should know them before you apply.</p></section>
    {GROUPS.map((g) => (<div className="cp-group" key={g}><p className="cp-eye">{g}</p>
      {ROLES.filter((r) => r.group === g).map((r) => (
        <a className="cp-row" key={r.slug} href={"/careers/" + r.slug}>
          <span className="cp-n">{r.n}</span><div><h3>{r.title}</h3><p>{r.line}</p></div>
          <span><span className="cp-chip">Remote · Freelance</span><span className="cp-chip cp-open">Open</span></span>
        </a>))}</div>))}
    <p className="cp-note">Work is freelance, project by project, with no guaranteed volume. We are hiring in India now and expect to hire abroad later.</p>
  </div></Shell>);
}

function Field({ f, vals, set, flip }) {
  const v = vals[f.key];
  if (f.type === "multi") return (<label>{f.label}<span className="cp-pills">{f.opts.map((o) => { const on = (v || []).includes(o);
    return <label key={o} className={"cp-pill" + (on ? " on" : "")}><input type="checkbox" checked={on} onChange={() => set(f.key, flip(v || [], o))} />{o}</label>; })}</span></label>);
  if (f.type === "select") return (<label>{f.label}<select value={v || ""} onChange={(e) => set(f.key, e.target.value)}><option value="">Choose…</option>{f.opts.map((o) => <option key={o}>{o}</option>)}</select></label>);
  if (f.type === "textarea") return (<label>{f.label}<textarea maxLength={1500} placeholder={f.ph} value={v || ""} onChange={(e) => set(f.key, e.target.value)} /></label>);
  return (<label>{f.label}<input type={f.type} maxLength={300} placeholder={f.ph} value={v || ""} onChange={(e) => set(f.key, e.target.value)} /></label>);
}

function Role({ role }) {
  const [vals, setVals] = useState({});
  const [tracks, setTracks] = useState([]);
  const [agreed, setAgreed] = useState(false);
  const [dataOk, setDataOk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
  document.title = role.title + " | Alvryn Studio";
  window.scrollTo(0, 0);
  setVals({});
  setTracks([]);
  setDone(false);
  setAgreed(false);
  setDataOk(false);
}, [role.slug, role.title]);
  const toApply = () => document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" });
  const set = (k, v) => setVals((s) => ({ ...s, [k]: v }));
  const flip = (list, x) => (list.includes(x) ? list.filter((y) => y !== x) : [...list, x]);
  const fields = [...CORE.flat(), ...role.extra];

  async function submit(e) {
    e.preventDefault(); setError("");
    if (!tracks.length) return setError("Choose at least one option you are applying for.");
    const age = Number(vals.age);
    if (!Number.isInteger(age) || age < 18) return setError("You must be 18 or older to apply.");
    const miss = fields.filter((f) => f.req && (f.type === "multi" ? !(vals[f.key] || []).length : !String(vals[f.key] || "").trim()));
    if (miss.length) return setError("Please complete: " + miss.map((m) => m.label).join("; ") + ".");
    if (!agreed || !dataOk) return setError("Please tick both agreement boxes.");
    const core = ["firstName", "lastName", "email", "whatsapp", "city", "state", "portfolioUrl"];
    const answers = {}; fields.forEach((f) => { if (!core.includes(f.key)) answers[f.key] = vals[f.key] || (f.type === "multi" ? [] : ""); });
    setBusy(true);
    try {
      const res = await fetch(API + "/studio/applications", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: role.slug, tracks, ...Object.fromEntries(core.map((k) => [k, vals[k] || ""])), answers, consent: true, website: vals.website || "" }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || "Something went wrong. Please try again.");
      setDone(true); toApply();
    } catch (err) { setError(err.message || "Could not reach the server. Please try again in a minute."); }
    finally { setBusy(false); }
  }

  return (<Shell>
    <div className="cp-w"><section className="cp-hero" style={{ paddingBottom: 20 }}><p className="cp-eye">{role.group} · Role {role.n} of 06</p><h1>{role.title}</h1><p className="cp-lead">{role.intro}</p></section>
      <div className="cp-grid"><div>
        <section className="cp-sec"><h2>The honest part first</h2>
          <ul className="cp-hard">
            <li>Work is not guaranteed. We assign projects one at a time, based on what clients need, your skills and your availability. Some weeks can be busy and some can be quiet.</li>
            <li>Pay is not guaranteed either. You are paid for the work you complete, so what you earn depends on the work you are given.</li>
            <li>The amounts on this page are where pay starts. They are not fixed rates, and they can change from project to project.</li>
            <li>Deadlines matter. If work is late or below the quality we agreed, you may get fewer projects, and we may adjust what you are paid for that piece.</li>
            <li>You begin with trial work. We may ask for two trial pieces, and those first two are unpaid.</li>
            <li>Clients review everything we deliver, and you will be asked to make changes. We expect you to take feedback calmly and professionally.</li>
          </ul></section>

        <section className="cp-sec"><h2>What you will do</h2>
          {role.tracks.map((tr) => (<div className="cp-track" key={tr.id}><h3>{tr.id}</h3><p className="r">Starting rate: {tr.rate}</p><p className="s">{tr.scope}</p><ul>{tr.skills.map((s) => <li key={s}>{s}</li>)}</ul></div>))}</section>

        <section className="cp-sec"><h2>How you will work</h2>
          <ul><li>The client approves the brief and creative direction before production starts.</li><li>We assign you a project with a deadline, assets and instructions.</li><li>You edit, then check your own work.</li><li>We run a quality check before the client sees anything.</li><li>The client sends feedback, and you handle the revisions.</li><li>We deliver, and your work is recorded for payment.</li></ul>
          <p>Exact deadlines for each project are given when the project is assigned.</p></section>

        <section className="cp-sec"><h2>How you will be paid</h2>
          <table className="cp-table"><tbody>{role.tracks.map((tr) => <tr key={tr.id}><td>{tr.id}</td><td>{tr.rate}</td></tr>)}</tbody></table>
          <p style={{ marginTop: 14 }}>{PAY_NOTE}</p>
          <p>When and how payments are made is explained in writing once you are selected.</p></section>

        <section className="cp-sec"><h2>Revisions</h2>
          <p>After we deliver a draft, the client reviews it and sends all their feedback together. You then make those changes. That is one revision round.</p>
          <ul style={{ marginTop: 12 }}>
            <li>Your pay covers the first two revision rounds.</li>
            <li>Fixing your own mistakes is always part of the job and never counts as a round.</li>
            <li>Small tweaks, like a typo, a timing change or a sound level, are part of the job too.</li>
            <li>If a client wants more than two rounds, or a completely different idea, we tell you whether it is paid extra before you start the extra work.</li></ul></section>

        <section className="cp-sec"><h2>Trial edits</h2>
          <p>We may ask for two trial edits, and they are unpaid. From the third trial, you are paid. We tell you the brief and deadline before you start. We never give your trial work to a client or post it publicly without your permission.</p></section>

        <section className="cp-sec"><h2>Working with others</h2>
          <p>You can work with other clients and studios while you work with us. We ask that your Alvryn work is on time, good in quality and confidential. If that stops being true, we may give you less work or stop assigning it.</p></section>

        <section className="cp-sec cp-good"><h2>What you get in return</h2>
          <ul><li>Real client projects, with a brief the client has approved before you begin.</li><li>A team that handles the clients, so you can focus on the craft.</li><li>A quality check before delivery that protects your reputation.</li><li>Pay can rise on longer, more complex or heavier projects.</li><li>Consistently strong people are first in line for more work. As the studio grows, we will consider our best people for a full-time role with higher pay.</li><li>Work from anywhere in India, on a flexible schedule.</li></ul></section>
      </div>
      <aside className="cp-side"><p className="cp-eye">At a glance</p><dl>
        <dt>Type</dt><dd>Freelance, project by project</dd><dt>Location</dt><dd>Remote, India</dd>
        <dt>Starting pay</dt><dd>{GLANCE[role.slug]}</dd><dt>Age</dt><dd>18 or older</dd><dt>Status</dt><dd>Open</dd></dl>
        <button className="cp-btn" onClick={toApply}>Read, agree and apply</button></aside></div>
    </div>

    <section className="cp-form" id="apply"><div className="cp-w" style={{ maxWidth: 780 }}>
      {done ? (<div className="cp-ok"><h3>Application received</h3><p>Thank you. We sent a confirmation to your email. We review every application and contact the people we move forward with.</p></div>) : (<>
        <h2 style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontSize: 32 }}>Apply for {role.title}</h2>
        <p style={{ fontSize: 14, marginTop: 6 }}>You must be 18 or older to work with Alvryn.</p>
        <div className="cp-steps"><span>1 Read</span><span>2 Agree</span><span>3 Apply</span></div>
        <div className="cp-agree">
          <label className="cp-pill" style={{ display: "flex" }}><input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />I have read this page. I understand that work and pay are not guaranteed.</label>
          <label className="cp-pill" style={{ display: "flex", marginTop: 8 }}><input type="checkbox" checked={dataOk} onChange={(e) => setDataOk(e.target.checked)} />Alvryn may store these details to assess my application and contact me.</label></div>
        <form onSubmit={submit}><fieldset disabled={!agreed || !dataOk}>
          {error && <div className="cp-err" role="alert">{error}</div>}
          <label>What you are applying for<span className="cp-pills">{role.tracks.map((tr) => <label key={tr.id} className={"cp-pill" + (tracks.includes(tr.id) ? " on" : "")}><input type="checkbox" checked={tracks.includes(tr.id)} onChange={() => setTracks(flip(tracks, tr.id))} />{tr.id}</label>)}</span></label>
          {CORE.map((row, i) => <div key={i} className={row.length > 1 ? "cp-r2" : ""}>{row.map((f) => <Field key={f.key} f={f} vals={vals} set={set} flip={flip} />)}</div>)}
          {role.extra.map((f) => <Field key={f.key} f={f} vals={vals} set={set} flip={flip} />)}
          <div className="cp-hp" aria-hidden="true"><label>Website<input type="text" tabIndex={-1} autoComplete="off" value={vals.website || ""} onChange={(e) => set("website", e.target.value)} /></label></div>
          <div><button className="cp-btn" type="submit" disabled={busy}>{busy ? "Sending…" : "Submit application"}</button></div>
        </fieldset></form></>)}
    </div></section></Shell>);
}

export default function CareersPages() {
  const { role } = useParams();
  if (!role) return <Index />;
  const r = ROLES.find((x) => x.slug === role);
  return r ? <Role role={r} /> : <Index />;
}