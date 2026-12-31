import { useState } from "react";

const API = `${import.meta.env.VITE_API_URL}/api`;
const SKIP = { "ngrok-skip-browser-warning": "true" };
const LABELS = { ELIGIBLE: "Eligible", NOT_ELIGIBLE: "Not eligible", NEEDS_VERIFICATION: "Needs verification", ERROR: "Error" };
const REQ = { SATISFIED: "Satisfied", NOT_SATISFIED: "Not satisfied", UNKNOWN: "Unknown" };
const KIND = { essential: "Essential", preferred: "Preferred", ambiguous: "Ambiguous" };
const TONE = { SATISFIED: "ok", ELIGIBLE: "ok", NOT_SATISFIED: "no", NOT_ELIGIBLE: "no", ERROR: "no", UNKNOWN: "maybe", NEEDS_VERIFICATION: "maybe" };

const CSS = `@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap");
:root{color-scheme:light;--navy:#14243D;--brand:#5145CD;--bg:#F7F8FC;--card:#fff;--ink:#172033;--muted:#687386;--line:#e6e8f0;--ok:#15803d;--no:#c02b3c;--maybe:#a16207}
html{scroll-behavior:smooth}body{margin:0;background:var(--bg)}
#root{width:100%!important;max-width:none!important;margin:0!important;border:0!important;text-align:left!important;display:block!important}
.app{font-family:Inter,system-ui,sans-serif;color:var(--ink);line-height:1.55;font-size:15px;min-height:100vh}
.app *{box-sizing:border-box}.app h1,.app h2,.app h3,.app p{margin:0;color:var(--ink);letter-spacing:-.01em}.app .muted{color:var(--muted)}
.top{position:sticky;top:0;z-index:5;background:rgba(255,255,255,.92);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.bar,.wrap{max-width:1100px;margin:auto;padding:0 20px}
.bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;min-height:60px}
.logo{display:flex;gap:10px;align-items:center;font-weight:800;color:var(--navy)}.logo span{display:grid;place-items:center;width:30px;height:30px;border-radius:8px;background:var(--navy);color:#fff}
.nav{display:flex;gap:4px}.nav a{padding:6px 12px;border-radius:8px;color:var(--muted);text-decoration:none;font-weight:500;transition:.2s}
.nav a:hover{background:var(--bg);color:var(--ink)}.nav a.on{background:#eeecfc;color:var(--brand)}.nav a.off{opacity:.4;pointer-events:none}
.wrap{display:grid;grid-template-columns:minmax(0,1fr);gap:28px;padding-top:40px;padding-bottom:64px}.wrap>*{scroll-margin-top:80px}
.hero{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:40px;align-items:center}
.app .hero h1{font-size:clamp(30px,4.2vw,44px);line-height:1.12;font-weight:800;color:var(--navy);margin-bottom:14px}
.proof{display:grid;gap:10px;margin-top:24px;padding:0;list-style:none}.proof li{display:flex;gap:10px;align-items:center;font-weight:500}.proof svg{color:var(--ok)}
.panel{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:22px;box-shadow:0 1px 2px #14243d0a,0 8px 24px #14243d0a;min-width:0}
.drop{display:flex;gap:14px;align-items:center;border:1.5px dashed #cdd1df;border-radius:12px;padding:16px;margin-bottom:12px;cursor:pointer;transition:.2s}
.drop:hover,.drop:focus-within,.drop.over{border-color:var(--brand);background:#f6f5ff}.drop.over{transform:scale(1.01)}
.drop.full{border-style:solid;border-color:#a7d7b5;background:#f4fbf6}.drop.err{border-color:var(--no);background:#fff5f6}
.drop input{position:absolute;opacity:0;width:1px;height:1px}.drop>div{min-width:0;flex:1;overflow-wrap:anywhere}
.ico{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:10px;background:#eeecfc;color:var(--brand)}
.btn{display:inline-flex;justify-content:center;gap:8px;align-items:center;font:inherit;font-weight:600;background:var(--brand);color:#fff;border:1px solid var(--brand);border-radius:9px;padding:9px 16px;cursor:pointer;transition:.2s}
.btn:hover:not(:disabled){transform:translateY(-1px);box-shadow:0 6px 14px #5145cd33}.btn.ghost{background:#fff;color:var(--ink);border-color:var(--line)}.btn:disabled{opacity:.45;cursor:default}.wide{width:100%}
.app button:focus-visible,.app a:focus-visible,.app summary:focus-visible,.app input:focus-visible{outline:3px solid #a5a0f0;outline-offset:2px}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:18px 0}
.stat{border:1px solid var(--line);border-radius:12px;padding:14px;display:flex;gap:12px;align-items:center}.stat b{display:block;font-size:24px;line-height:1.1}
.stat.ok .ico,.stat.no .ico,.stat.maybe .ico{color:var(--t);background:color-mix(in srgb,var(--t) 11%,white)}
.tabs{display:flex;flex-wrap:wrap;gap:4px}.seg{background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:4px;width:fit-content;max-width:100%}
.tab{font:inherit;font-weight:500;background:transparent;border:0;border-radius:7px;padding:6px 12px;cursor:pointer;color:var(--muted);transition:.2s}
.tab.on{background:#fff;color:var(--brand);box-shadow:0 1px 3px #14243d1f}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,420px),1fr));gap:12px;margin:16px 0}
.card{display:flex;flex-direction:column;gap:12px;border:1px solid var(--line);border-radius:12px;padding:16px;transition:.2s;animation:in .35s both}
.card:hover{transform:translateY(-2px);box-shadow:0 8px 20px #14243d14}.card.sel{border-color:var(--brand)}
.card label{display:flex;gap:12px;cursor:pointer;flex:1}.card input{width:18px;height:18px;flex:none;accent-color:var(--brand)}
.foot{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px}
.chip{display:inline-flex;gap:6px;align-items:center;font-size:12.5px;font-weight:600;border-radius:99px;padding:3px 10px;background:#eff1f6;color:var(--muted);white-space:nowrap}
.ok{--t:var(--ok)}.no{--t:var(--no)}.maybe{--t:var(--maybe)}.chip.ok,.chip.no,.chip.maybe{color:var(--t);background:color-mix(in srgb,var(--t) 10%,white)}
.meter{display:flex;gap:4px;margin:16px 0 6px}.meter i{flex:1;height:8px;border-radius:4px;background:var(--t)}
.why{border-radius:10px;padding:12px 14px;margin-top:14px;background:color-mix(in srgb,var(--t) 8%,white)}
.app .group{font-size:15px;margin:22px 0 4px}
.req{border:1px solid var(--line);border-left:3px solid var(--t);border-radius:10px;padding:12px 14px;margin-top:8px}
.req summary{cursor:pointer;display:flex;gap:10px;justify-content:space-between;align-items:start}.req p{font-size:14px;margin-top:8px;overflow-wrap:anywhere}
.ask{border:1px solid #f0d9a8;background:#fffaee;border-radius:10px;padding:14px;margin-top:10px}
.note{display:flex;gap:10px;align-items:center;padding:12px 16px;border-radius:10px;background:#fff;border:1px solid var(--line)}
.spin{display:inline-block;flex:none;width:15px;height:15px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:r .7s linear infinite}
.empty{text-align:center;padding:36px 16px}.app iframe{width:100%;height:640px;border:1px solid var(--line);border-radius:10px;margin-top:14px}
@keyframes r{to{transform:rotate(360deg)}}@keyframes in{from{opacity:0;transform:translateY(8px)}}
@media (max-width:520px){.wrap{padding-top:24px;padding-left:12px;padding-right:12px}.panel{padding:16px}.nav{width:100%;padding-bottom:8px}.nav a{flex:1;text-align:center}}
@media (prefers-reduced-motion:reduce){.app *{animation:none!important;transition:none!important}}`;

const PATHS = {
  doc: "M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6",
  job: "M4 8h16v12H4zM9 8V4h6v4M4 13h16",
  check: "M5 12l5 5L19 7",
  x: "M6 6l12 12M18 6L6 18",
  help: "M9 9a3 3 0 115 2c-1 1-2 1-2 3M12 18h.01",
  search: "M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l4 4",
};
const Icon = ({ name, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PATHS[name]} /></svg>
);
const GLYPH = { ok: "check", no: "x", maybe: "help" };
const Chip = ({ tone, children }) => <span className={`chip ${tone || ""}`}>{tone && <Icon name={GLYPH[tone]} size={13} />}{children}</span>;
const WHY = {
  ELIGIBLE: "Every essential requirement is supported by evidence.",
  NOT_ELIGIBLE: "At least one essential requirement is not met. See “Missing requirements”.",
  NEEDS_VERIFICATION: "Some requirements cannot be confirmed from your CV.",
  ERROR: "This offer could not be analyzed.",
};
const GROUPS = [["NOT_SATISFIED", "Missing requirements"], ["UNKNOWN", "Needs manual verification"], ["SATISFIED", "Matched requirements"]];

async function call(path, options = {}) {
  const res = await fetch(API + path, { ...options, headers: { ...SKIP, ...options.headers } });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(typeof body.detail === "string" ? body.detail : `HTTP ${res.status}`);
  }
  return res;
}
const getJson = async (path, options) => (await call(path, options)).json();
const post = (path, body) => getJson(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
export default function App() {
  const [files, setFiles] = useState({});
  const [sid, setSid] = useState(null);
  const [offers, setOffers] = useState([]);
  const [selected, setSelected] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [detail, setDetail] = useState(null);
  const [answers, setAnswers] = useState({});
  const [answered, setAnswered] = useState([]);
  const [preview, setPreview] = useState(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [drag, setDrag] = useState("");
  const [bad, setBad] = useState({});

  async function run(label, action) {
    setBusy(label); setError("");
    try { await action(); } catch (e) { setError(e.message); }
    setBusy("");
  }

  const upload = () => run("Uploading and detecting job offers…", async () => {
    const form = new FormData();
    form.append("cv", files.cv);
    form.append("offers", files.offers);
    const data = await getJson("/upload", { method: "POST", body: form });
    setSid(data.session_id); setOffers(data.offers); setSelected([]); setDetail(null); setAnswered([]); setPreview(null);
  });

  const analyze = () => run("Starting…", async () => {
    await post("/analyze", { session_id: sid, offer_ids: selected });
    let stage = "queued";
    while (stage !== "done" && !stage.startsWith("error")) {
      await new Promise((r) => setTimeout(r, 3000));
      stage = (await getJson(`/status/${sid}`)).stage;
      setBusy(`Server step: ${stage}`);   // real backend state
    }
    if (stage !== "done") throw new Error(stage);
    setOffers(await getJson(`/offers/${sid}`));
    setAnswered([]); setDetail(null); setPreview(null);
  });

  const open = (id) => run("Loading…", async () => {
    setPreview(null); setAnswers({});
    setDetail(await getJson(`/offers/${sid}/${id}`));
  });

  const confirm = () => run("Re-checking eligibility…", async () => {
    const id = detail.offer_id;
    setDetail(await post("/confirm", { session_id: sid, offer_id: id, answers }));
    setAnswered([...answered, id]);
    setOffers(await getJson(`/offers/${sid}`));
  });

  const getCv = (format) => run("Preparing your CV…", async () => {
    const blob = await (await call(`/download/${sid}/${detail.offer_id}?format=${format}`)).blob();
    const url = URL.createObjectURL(blob);
    if (format === "preview") return setPreview(url);
    const a = document.createElement("a");
    a.href = url; a.download = `cv_${detail.offer_id}.${format}`; a.click();
  });

  const shown = offers.filter((o) => filter === "ALL" || o.decision === filter);
  const count = (d) => offers.filter((o) => o.decision === d).length;
  const questions = detail?.decision === "NEEDS_VERIFICATION" && !answered.includes(detail.offer_id)
    ? detail.results.filter((r) => r.status === "UNKNOWN" && r.category !== "preferred") : [];
  const essentials = detail?.results.filter((r) => r.category === "essential") || [];
  const current = offers.find((o) => o.offer_id === detail?.offer_id);
  const step = detail ? 3 : sid ? 2 : 1;

  const pick = (key, file) => {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".pdf") || file.size > 10 * 1024 * 1024) {
      setBad((b) => ({ ...b, [key]: "Choose a PDF file of 10 MB or less." }));
      return setFiles((f) => ({ ...f, [key]: undefined }));
    }
    setBad((b) => ({ ...b, [key]: "" })); setError(""); setFiles((f) => ({ ...f, [key]: file }));
  };

  return (
    <div className="app">
      <style>{CSS}</style>
      <header className="top">
        <div className="bar">
          <div className="logo"><span><Icon name="check" /></span>SmartCV AI</div>
          <nav className="nav" aria-label="Sections">
            {[["documents", "Documents", true], ["offers", "Offers", !!sid], ["results", "Results", !!detail]].map(([id, name, ready], i) => (
              <a key={id} href={`#${id}`} aria-disabled={!ready} aria-current={step === i + 1 ? "step" : undefined}
                className={!ready ? "off" : step === i + 1 ? "on" : ""}>{name}</a>
            ))}
          </nav>
        </div>
      </header>
      <main className="wrap">
        <div className="hero" id="documents">
          <div>
            <h1>Apply where your CV proves it.</h1>
            <p className="muted">SmartCV AI checks each job requirement against your CV before writing anything.</p>
            <ul className="proof">
              {["Evidence shown for every match", "Missing information is asked, never guessed", "A tailored CV only when you qualify"].map((t) => <li key={t}><Icon name="check" />{t}</li>)}
            </ul>
          </div>
          <div className="panel">
            {[["cv", "Your General CV", "doc"], ["offers", "Job Offers", "job"]].map(([key, label, icon]) => (
              <label key={key} className={`drop ${bad[key] ? "err" : files[key] ? "full" : ""} ${drag === key ? "over" : ""}`}
                onDragOver={(e) => { e.preventDefault(); setDrag(key); }}
                onDragLeave={() => setDrag("")}
                onDrop={(e) => { e.preventDefault(); setDrag(""); pick(key, e.dataTransfer.files[0]); }}>
                <span className="ico"><Icon name={icon} /></span>
                <div>
                  <strong>{label}</strong><br />
                  <span className="muted">{bad[key] || (files[key] ? `${files[key].name} (${Math.ceil(files[key].size / 1024)} KB)` : "Drop a PDF or click to browse")}</span>
                </div>
                {files[key] && <Chip tone="ok">Ready</Chip>}
                <input type="file" accept="application/pdf" onChange={(e) => pick(key, e.target.files[0])} />
              </label>
            ))}
            <button className="btn wide" onClick={upload} disabled={!files.cv || !files.offers || !!busy}>
              {busy.startsWith("Uploading") ? <span className="spin" /> : <Icon name="search" />}
              {busy.startsWith("Uploading") ? "Detecting…" : "Detect Job Offers"}
            </button>
          </div>
        </div>

        {busy && <div className="note" role="status"><span className="spin" />{busy}</div>}
        {error && <div className="note" role="alert" style={{ color: "var(--no)" }}><Icon name="x" />{error}</div>}

        {!sid && <div className="panel empty" id="offers"><h3>No offers yet</h3><p className="muted">Upload both PDFs to see the detected job offers here.</p></div>}
        {sid && (
          <section className="panel" id="offers">
            <h2>Job offers</h2>
            <div className="stats">
              {[["", "job", offers.length, "Detected"], ["ok", "check", count("ELIGIBLE"), "Eligible"], ["no", "x", count("NOT_ELIGIBLE"), "Not eligible"], ["maybe", "help", count("NEEDS_VERIFICATION"), "Needs verification"]].map(([tone, icon, n, label]) => (
                <div key={label} className={`stat ${tone}`}><span className="ico"><Icon name={icon} /></span><div><b>{n}</b><span className="muted">{label}</span></div></div>
              ))}
            </div>
            <div className="tabs seg">
              {["ALL", "ELIGIBLE", "NOT_ELIGIBLE", "NEEDS_VERIFICATION"].map((k) => (
                <button key={k} aria-pressed={filter === k} className={filter === k ? "tab on" : "tab"} onClick={() => setFilter(k)}>{k === "ALL" ? "All" : LABELS[k]}</button>
              ))}
            </div>
            <div className="cards" key={filter}>
              {shown.map((o) => (
                <article className={selected.includes(o.offer_id) ? "card sel" : "card"} key={o.offer_id}>
                  <label>
                    <input type="checkbox" checked={selected.includes(o.offer_id)}
                      onChange={(e) => setSelected(e.target.checked ? [...selected, o.offer_id] : selected.filter((x) => x !== o.offer_id))} />
                    <span><strong>{o.title}</strong><br /><span className="muted">{o.company}<br />Page {o.start_page}</span></span>
                  </label>
                  <div className="foot">
                    <Chip tone={TONE[o.decision]}>{LABELS[o.decision] || "Not analyzed"}</Chip>
                    <button className="btn ghost" onClick={() => open(o.offer_id)} disabled={!o.decision || !!busy}>View Details</button>
                  </div>
                </article>
              ))}
            </div>
            {!shown.length && <p className="muted empty">No offers in this category.</p>}
            <div className="foot">
              <span className="muted">{selected.length} selected</span>
              <button className="btn" onClick={analyze} disabled={!selected.length || !!busy}>Analyze selected</button>
            </div>
          </section>
        )}

        {detail && (
          <section className="panel" id="results" ref={(el) => { if (el && el.dataset.offer !== detail.offer_id) { el.dataset.offer = detail.offer_id; el.scrollIntoView(); } }} style={{ scrollMarginTop: 80 }}>
            <div className="foot">
              <div><h2>{current?.title}</h2><p className="muted">{current?.company}</p></div>
              <Chip tone={TONE[detail.decision]}>{LABELS[detail.decision]}</Chip>
            </div>
            <div className={`why ${TONE[detail.decision]}`}>{WHY[detail.decision]} {detail.error}</div>
            {essentials.length > 0 && <>
              <div className="meter" aria-hidden="true">{essentials.map((r) => <i key={r.id} className={TONE[r.status]} />)}</div>
              <p className="muted">{essentials.filter((r) => r.status === "SATISFIED").length} of {essentials.length} essential requirements matched</p>
            </>}
            {questions.map((q) => (
              <div className="ask" key={q.id}>
                <p>Do you meet this requirement? <strong>{q.text}</strong></p>
                <div className="tabs">
                  {[["yes", "Yes"], ["no", "No"], ["cannot", "I can’t confirm"]].map(([v, t]) => (
                    <button key={v} aria-pressed={answers[q.id] === v} className={answers[q.id] === v ? "tab on" : "tab"} onClick={() => setAnswers({ ...answers, [q.id]: v })}>{t}</button>
                  ))}
                </div>
              </div>
            ))}
            {questions.length > 0 && <p style={{ marginTop: 10 }}><button className="btn" onClick={confirm} disabled={questions.some((q) => !answers[q.id]) || !!busy}>Submit my answers</button></p>}
            {GROUPS.map(([status, title]) => {
              const list = detail.results.filter((r) => r.status === status);
              return list.length > 0 && (
                <div key={status}>
                  <h3 className="group">{title} ({list.length})</h3>
                  {list.map((r) => (
                    <details key={r.id} className={`req ${TONE[r.status]}`}>
                      <summary><span><strong>{r.text}</strong><br /><span className="muted">{KIND[r.category]}</span></span><Chip tone={TONE[r.status]}>{REQ[r.status]}</Chip></summary>
                      <p><strong>Evidence {r.source === "user_confirmation" ? "confirmed by you" : "from your CV"}:</strong> {r.evidence.join(" / ") || "none"}</p>
                      <p><strong>AI interpretation:</strong> {r.explanation}</p>
                      <p className="muted">{r.source_passage}</p>
                    </details>
                  ))}
                </div>
              );
            })}
            {detail.decision === "ELIGIBLE" && detail.has_cv && (
              <div className="tabs" style={{ marginTop: 18, gap: 8 }}>
                <button className="btn" onClick={() => getCv("pdf")}><Icon name="doc" />Download PDF</button>
                <button className="btn ghost" onClick={() => getCv("docx")}>Download DOCX</button>
                <button className="btn ghost" onClick={() => getCv("preview")}>CV preview</button>
              </div>
            )}
            {preview && <iframe title="CV preview" src={preview} />}
          </section>
        )}
      </main>
    </div>
  );
}