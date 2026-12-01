import React, { useState, useEffect } from "react";

const API = "https://alvryn-studio-backend.onrender.com";
const SPECS = ["Short-form", "Long-form"];
const EMPTY = { firstName: "", lastName: "", email: "", country: "", portfolioUrl: "", instagramUrl: "", software: "",
  weeklyHours: "", rateShort: "", rateLong: "", why: "", website: "", consent: false };

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;500;600;700&family=Poiret+One&display=swap');
.cr{--ink:#0a0a0a;--paper:#F4F2ED;--alt:#E9E5DC;--amber:#D9743C;min-height:100vh;background:var(--paper);color:var(--ink);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;line-height:1.6}
.cr *{box-sizing:border-box}.cr h1,.cr h2,.cr h3,.cr p,.cr ul{margin:0}
.cr ::selection{background:#DDD5C9}
.cr-head{display:flex;justify-content:space-between;align-items:center;padding:24px max(6vw,24px);border-bottom:1px solid rgba(10,10,10,.1)}
.cr-mark{font-family:'Poiret One',sans-serif;text-transform:uppercase;font-size:26px;letter-spacing:.1em;text-decoration:none;color:var(--ink)}
.cr-back{font-size:13px;color:rgba(10,10,10,.6);text-decoration:none}
.cr-wrap{max-width:820px;margin:0 auto;padding:0 max(6vw,24px)}
.cr-hero{padding:80px 0 56px}
.cr-eye{font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:rgba(10,10,10,.5)}
.cr h1{font-family:'Bricolage Grotesque',sans-serif;font-weight:600;font-size:clamp(34px,5vw,56px);letter-spacing:-.02em;line-height:1.1;margin:16px 0 14px}
.cr-meta{font-size:13px;color:rgba(10,10,10,.55);margin-bottom:28px}
.cr-btn{font:600 14px -apple-system,sans-serif;background:var(--ink);color:#fff;border:1px solid var(--ink);border-radius:100px;padding:14px 30px;cursor:pointer;text-decoration:none;display:inline-block}
.cr-btn:hover{background:#292826}.cr-btn:disabled{opacity:.6;cursor:wait}
.cr-sec{padding:44px 0;border-top:1px solid rgba(10,10,10,.12)}
.cr-sec h2{font-family:'Bricolage Grotesque',sans-serif;font-weight:600;font-size:24px;margin-bottom:14px}
.cr-sec p,.cr-sec li{font-size:15px;color:rgba(10,10,10,.68)}.cr-sec ul{padding-left:20px;display:grid;gap:8px}
.cr-form{background:var(--alt);padding:56px 0 90px;margin-top:20px}
.cr-form h2{font-family:'Bricolage Grotesque',sans-serif;font-weight:600;font-size:30px;margin-bottom:8px}
.cr-form form{display:grid;gap:18px;margin-top:28px}
.cr-row{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.cr label{display:grid;gap:7px;font-size:13px;font-weight:500}.cr label small{font-weight:400;color:rgba(10,10,10,.5)}
.cr input[type=text],.cr input[type=email],.cr input[type=url],.cr textarea{font:inherit;font-size:14px;width:100%;border:1px solid rgba(10,10,10,.22);border-radius:6px;padding:12px;background:#fff;color:var(--ink);min-height:46px}
.cr textarea{min-height:120px;resize:vertical}
.cr input:focus-visible,.cr textarea:focus-visible,.cr button:focus-visible{outline:3px solid var(--amber);outline-offset:2px}
.cr-checks{display:flex;gap:22px;flex-wrap:wrap}.cr-check{display:flex!important;grid-template-columns:none;align-items:center;gap:9px;font-weight:400!important}
.cr-check input{width:auto;min-height:0}
.cr-err{border:1px solid #e4c9b8;background:#fff7f0;color:#853d20;padding:12px 16px;border-radius:6px;font-size:13px}
.cr-ok{background:#fff;border:1px solid rgba(10,10,10,.12);border-radius:10px;padding:40px;margin-top:28px}
.cr-ok h3{font-family:'Bricolage Grotesque',sans-serif;font-size:24px;margin-bottom:10px}
.cr-hp{position:absolute;left:-9999px;height:0;overflow:hidden}
@media(max-width:640px){.cr-row{grid-template-columns:1fr}.cr-hero{padding:56px 0 40px}.cr-ok{padding:28px}}
`;

export default function CareersEditorPage() {
  const [f, setF] = useState(EMPTY);
  const [specs, setSpecs] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => { document.title = "Video Editor, Open Call | Alvryn Studio"; window.scrollTo(0, 0); }, []);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const toggle = (s) => setSpecs(specs.includes(s) ? specs.filter((x) => x !== s) : [...specs, s]);

  async function submit(e) {
    e.preventDefault();
    setError("");
    if (!specs.length) return setError("Choose at least one speciality.");
    if (!f.consent) return setError("Please confirm the consent box.");
    setBusy(true);
    try {
      const res = await fetch(API + "/studio/apply", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, specialties: specs }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || "Something went wrong. Please try again.");
      setDone(true);
      document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" });
    } catch (err) {
      setError(err.message || "Could not reach the server. Please try again in a minute.");
    } finally { setBusy(false); }
  }

  return (
    <div className="cr">
      <style>{CSS}</style>
      <header className="cr-head"><a className="cr-mark" href="/">Alvryn</a><a className="cr-back" href="/#careers">← All careers</a></header>

      <div className="cr-wrap">
        <section className="cr-hero">
          <p className="cr-eye">Alvryn Studio · Careers</p>
          <h1>Video Editor, Open Call</h1>
          <p className="cr-meta">Remote · Freelance · Global</p>
          <a className="cr-btn" href="#apply" onClick={(e) => { e.preventDefault(); document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" }); }}>Apply now</a>
        </section>

        <section className="cr-sec"><h2>About Alvryn Studio</h2>
          <p>Alvryn Studio edits Reels, Shorts and YouTube videos for creators, personal brands and businesses. We are building a network of editors who take pride in the details: the cut on the beat, the caption that reads cleanly, the file that arrives on time.</p></section>

        <section className="cr-sec"><h2>The opportunity</h2>
          <p>You would edit client projects as an independent freelancer, in short-form, long-form or both. Projects are assigned one at a time. There is no guaranteed volume of work or monthly income, and rates are agreed before a project starts.</p></section>

        <section className="cr-sec"><h2>What we look for</h2>
          <ul><li>Storytelling and pacing that keeps viewers watching</li><li>Clean sound, captions and visual quality</li><li>Consistency across several videos, not one great reel</li><li>Reliable communication and deadlines</li><li>Willingness to follow a client's style and take feedback</li></ul></section>

        <section className="cr-sec"><h2>How selection works</h2>
          <ul><li>We review every application and portfolio.</li><li>Shortlisted editors may be asked to complete a short editing test.</li><li>Selected editors receive an invitation and an editor agreement.</li></ul></section>
      </div>

      <section className="cr-form" id="apply">
        <div className="cr-wrap">
          {done ? (
            <div className="cr-ok"><h3>Application received</h3>
              <p>Thank you. We sent a confirmation to your email. We review every application and contact the editors we move forward with.</p></div>
          ) : (<>
            <h2>Apply</h2>
            <p>Links only, no file uploads. Share a portfolio or showreel we can open.</p>
            <form onSubmit={submit}>
              {error && <div className="cr-err" role="alert">{error}</div>}
              <div className="cr-row">
                <label>First name<input type="text" required maxLength={80} value={f.firstName} onChange={set("firstName")} autoComplete="given-name" /></label>
                <label>Last name<input type="text" required maxLength={80} value={f.lastName} onChange={set("lastName")} autoComplete="family-name" /></label>
              </div>
              <div className="cr-row">
                <label>Email<input type="email" required value={f.email} onChange={set("email")} autoComplete="email" /></label>
                <label>Country<input type="text" required maxLength={80} value={f.country} onChange={set("country")} autoComplete="country-name" /></label>
              </div>
              <label>Portfolio or showreel link<input type="url" required placeholder="https://" value={f.portfolioUrl} onChange={set("portfolioUrl")} /></label>
              <label>Instagram link <small>(optional)</small><input type="url" placeholder="https://" value={f.instagramUrl} onChange={set("instagramUrl")} /></label>
              <label>Speciality
                <span className="cr-checks">{SPECS.map((s) => (
                  <span key={s} className="cr-check"><input type="checkbox" id={"sp" + s} checked={specs.includes(s)} onChange={() => toggle(s)} /><label htmlFor={"sp" + s} style={{ fontWeight: 400 }}>{s}</label></span>))}</span></label>
              <div className="cr-row">
                <label>Editing software<input type="text" required maxLength={200} placeholder="e.g. Premiere Pro, DaVinci Resolve" value={f.software} onChange={set("software")} /></label>
                <label>Weekly availability<input type="text" required maxLength={60} placeholder="e.g. 20 hours" value={f.weeklyHours} onChange={set("weeklyHours")} /></label>
              </div>
              <div className="cr-row">
                <label>Expected rate per short-form edit<input type="text" required maxLength={80} placeholder="e.g. ₹1,000 or $15" value={f.rateShort} onChange={set("rateShort")} /></label>
                <label>Expected rate per long-form edit <small>(optional)</small><input type="text" maxLength={80} value={f.rateLong} onChange={set("rateLong")} /></label>
              </div>
              <label>Why would you like to work with Alvryn?<textarea required minLength={20} maxLength={1500} value={f.why} onChange={set("why")} /></label>
              <div className="cr-hp" aria-hidden="true"><label>Website<input type="text" tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} /></label></div>
              <span className="cr-check"><input type="checkbox" id="consent" checked={f.consent} onChange={set("consent")} /><label htmlFor="consent" style={{ fontWeight: 400 }}>I agree that Alvryn may store these details to assess my application and contact me about it.</label></span>
              <div><button className="cr-btn" type="submit" disabled={busy}>{busy ? "Sending…" : "Submit application"}</button></div>
            </form>
          </>)}
        </div>
      </section>
    </div>
  );
}