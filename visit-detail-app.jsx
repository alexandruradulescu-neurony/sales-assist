/* eslint-disable */
const { useState } = React;

const Ic = ({ name, size = 16, style, className = "" }) => (
  <span className={`ic ic-${name} ${className}`} style={{ width: size, height: size, ...style }} />
);

/* ─── Sidebar ─── */
const SIDEBAR_HREFS = {"dashboard":"Dashboard.html","visits":"Visits.html","calendar":"Calendar.html","live":"LiveAgent.html","agents":"Agents.html","clients":"Clients.html","method":"Methodologies.html","calls":"Calls.html"};
const NAV_OVERVIEW = [
  { id: "dashboard", label: "Dashboard", icon: "grid" },
  { id: "visits", label: "Visits", icon: "invite-alt", count: 12 },
  { id: "calendar",  label: "Calendar",  icon: "objects-column" },
  { id: "live",      label: "Live Agent",icon: "comment-alt-dots", count: 2 },
];
const NAV_MANAGE = [
  { id: "agents",   label: "Agents",        icon: "id-badge" },
  { id: "clients",  label: "Clients",       icon: "building" },
  { id: "method",   label: "Methodologies", icon: "grid" },
  { id: "calls",    label: "Calls",         icon: "comment-alt-dots" },
];

function Sidebar({ active }) {
  const Row = (it) => (
    <a key={it.id} href={SIDEBAR_HREFS[it.id]} className={`row ${active === it.id ? "active" : ""}`}>
      <span className="iconslot"><Ic name={it.icon} size={18} /></span>
      <span className="label">{it.label}</span>
      {it.count != null && <span className="count">{it.count}</span>}
    </a>
  );
  return (
    <aside className="sb">
      <div className="brand">
        <span className="mark">S</span>
        <div>
          <div className="nm">Sales Assistant</div>
          <div className="role">Manager</div>
        </div>
      </div>
      <h4>Overview</h4>
      <div className="group">{NAV_OVERVIEW.map(Row)}</div>
      <h4>Manage</h4>
      <div className="group">{NAV_MANAGE.map(Row)}</div>
      <div className="spacer" />
      <a className="row"><span className="iconslot"><Ic name="menu-dots" size={18} /></span><span className="label">Settings</span></a>
      <div className="me">
        <span className="av">DC</span>
        <div>
          <div className="nm">Dan Cantaragiu</div>
          <div className="role">Logout</div>
        </div>
      </div>
    </aside>
  );
}

/* ─── Header ─── */
function Header() {
  return (
    <>
      <div className="hdr-utility">
        <div className="left">
          <div className="crumb">
            <a>Visits</a><span className="sep">/</span>
            <a>May 8</a><span className="sep">/</span>
            <span className="here">Acme Corporation</span>
          </div>
        </div>
        <div className="right" style={{display:"flex",alignItems:"center",gap:8}}>
          <button className="secondary"><Ic name="invite-alt" size={13} /> Open in CRM</button>
          <button className="secondary"><Ic name="invite-alt" size={13} /> Share</button>
          <button className="icon-btn" aria-label="More"><Ic name="menu-dots" size={16} /></button>
        </div>
      </div>

      <div className="hdr-page">
        <div className="title">
          <h1>Acme Corporation</h1>
          <div className="metastrip">
            <span className="who-tag"><span className="av">MP</span>Mircea Popescu</span>
            <span className="sep">·</span>
            <span>Friday, May 8 · 11:30–12:15</span>
            <span className="sep">·</span>
            <span className="meth">Challenger Sale</span>
            <span className="sep">·</span>
            <span className="vid">Visit #SA-2026-0412</span>
          </div>
        </div>
        <div className="right">
          <span className="chip green"><span className="dot" />Complete</span>
        </div>
      </div>
    </>
  );
}

/* ─── Stepper ─── */
const STEPS = [
  { id: "planned",  label: "Planned",   ts: "Apr 30 · 14:12", state: "done" },
  { id: "precall",  label: "Pre-Call",  ts: "May 8 · 09:18",  state: "done" },
  { id: "meeting",  label: "Meeting",   ts: "May 8 · 11:30–12:15", state: "done" },
  { id: "postcall", label: "Post-Call", ts: "May 8 · 12:32", state: "current" },
  { id: "complete", label: "Complete",  ts: "Pending sync",   state: "pending" },
];

function Stepper() {
  return (
    <div className="stepper">
      <div className="row">
        {STEPS.map((s) => (
          <div key={s.id} className={`step ${s.state}`}>
            <span className="bubble">
              {s.state === "done" ? <Ic name="check" size={14} />
                : s.state === "current" ? <Ic name="clock" size={14} />
                : <Ic name="circle-empty" size={14} />}
            </span>
            <span className="lbl">{s.label}</span>
            <span className="ts">{s.ts}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Metadata strip ─── */
function MetaCard() {
  return (
    <div className="dcard">
      <div className="kv-strip">
        <div className="kv">
          <span className="l">Client</span>
          <span className="v">Acme Corporation
            <span className="sub">Industrial · Mid-market</span>
          </span>
        </div>
        <div className="kv">
          <span className="l">CRM Deal</span>
          <span className="v"><span className="crmdot" />Linked
            <span className="sub">#SF-08214 · Salesforce</span>
          </span>
        </div>
        <div className="kv">
          <span className="l">Pre-Call</span>
          <span className="v">Reviewed by John
            <span className="sub">May 8 · 09:18 · 2:14 duration</span>
          </span>
        </div>
        <div className="kv">
          <span className="l">Post-Call</span>
          <span className="v">Reviewed by John
            <span className="sub">May 8 · 12:24 · 3:48 duration</span>
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─── Attendees ─── */
const ATTENDEES = [
  { ini: "MP", name: "Mircea Popescu", role: "Account Executive", agent: true },
  { ini: "SJ", name: "Sarah Johnson",  role: "VP Sales" },
  { ini: "MK", name: "Michael Kim",    role: "CFO" },
  { ini: "RP", name: "Rita Patel",     role: "Legal Counsel" },
  { ini: "DB", name: "David Brown",    role: "Director, Operations" },
];

function Attendees() {
  return (
    <div className="dcard">
      <h3>Attendees <span className="meta">5 confirmed</span></h3>
      <div className="attendees">
        {ATTENDEES.map((a, i) => (
          <span key={i} className="att">
            <span className={`av ${a.agent ? "cyan" : ""}`}>{a.ini}</span>
            <span>{a.name}</span>
            <span className="sep">·</span>
            <span className="role">{a.role}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── Call panels ─── */
function CallPanel({ kind, title, desc, meta, snippet }) {
  return (
    <>
      <div className="callpanel">
        <span className="thumb"><span className="play" /></span>
        <div className="body">
          <div className="ttl">{title}</div>
          <div className="desc">{desc}</div>
          <div className="meta">
            {meta.map((m, i) => (
              <React.Fragment key={i}>
                {i > 0 && <span className="sep">·</span>}
                <span>{m}</span>
              </React.Fragment>
            ))}
          </div>
        </div>
        <div className="actions">
          <button className="secondary"><Ic name="circle-check" size={12} />Replay</button>
          <button className="ovf" aria-label="More"><Ic name="menu-dots" size={14} /></button>
        </div>
      </div>
      {snippet && (
        <div className="snippet">
          <span className="who">Agent <span className="ts">· {snippet.ts}</span></span>
          {snippet.text}
        </div>
      )}
    </>
  );
}

function PreCall() {
  return (
    <div className="dcard">
      <h3>Pre-Meeting Call <span className="meta"><span className="dot" />Played 09:18</span></h3>
      <CallPanel
        title="Challenger framing — Acme expansion"
        desc="Disrupt Sarah's status quo on Q3 procurement. Lead with the unconsidered cost of integration debt; pivot to the Acme-specific TCO breakdown the team built last week."
        meta={["3 talking points", "1 risk flag", "2:14 duration", "Challenger Sale"]}
        snippet={{ ts: "0:42", text: "\"Sarah, before we get into the demo I want to pressure-test something — the assumption that procurement cycles get cheaper at scale. We've found the opposite for Acme's tier of integration footprint.\"" }}
      />
    </div>
  );
}

function PostCall() {
  return (
    <div className="dcard">
      <h3>Post-Meeting Call <span className="meta"><span className="dot" />Reviewed by John · 12:24</span></h3>
      <CallPanel
        title="Debrief — TCO reframe landed"
        desc="John walked through Sarah's reaction to the integration-debt narrative. CFO Michael Kim asked the surprise budget question; legal flagged data-residency."
        meta={["4 outcomes", "3 next steps", "3:48 duration", "Challenger Sale"]}
      />
      <div className="ministats">
        <div className="ministat">
          <span className="l">Sentiment</span>
          <span className="v">Positive<span className="delta">+0.42</span></span>
        </div>
        <div className="ministat">
          <span className="l">Talk ratio</span>
          <span className="v">38% / 62%</span>
        </div>
        <div className="ministat">
          <span className="l">Objections raised</span>
          <span className="v">2<span className="delta">EU residency, ramp</span></span>
        </div>
        <div className="ministat">
          <span className="l">Champion strength</span>
          <span className="v">Strong</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Debrief Summary ─── */
function Debrief() {
  return (
    <div className="dcard debrief">
      <h3>Debrief summary <span className="meta"><span className="dot" />Synced to CRM · 12:31</span></h3>
      <p>
        Meeting with Sarah Johnson (VP Sales) and Michael Kim (CFO) at <strong>Acme Corporation</strong> went strongly. The Challenger framing on integration debt landed — Sarah agreed <strong>in principle</strong> that the TCO model materially understates Year-2 cost when applied to Acme's tier. Michael surfaced an unbudgeted concern around the EU data-residency clause; Rita Patel (Legal) joined for the last 12 minutes to clarify scope.
      </p>
      <p>
        Path forward: a scoped pilot at <strong>$120k ARR</strong> for 90 days against the Sao Paulo and Frankfurt regions, with a board readout on June 12. John to deliver the TCO reframe deck and updated MSA exhibit by Tuesday. Win probability raised from 58% → <strong>72%</strong>.
      </p>
    </div>
  );
}

/* ─── Right rail ─── */
function ManagerNotes() {
  const [val, setVal] = useState(
    "Push John to lock the EU-residency exhibit before the next call — Rita is the gating decision-maker, not Michael. Frame the pilot as 90 days, not Q3-ending; Acme's fiscal calendar shifts the pressure off our procurement window. Skip the generic Challenger opener; Sarah is already past discovery."
  );
  return (
    <div className="dcard notes">
      <h3>Manager notes <span className="meta">Saved · 12:33</span></h3>
      <textarea value={val} onChange={(e) => setVal(e.target.value)} />
      <div className="fieldrow">
        <span className="l">Methodology override</span>
        <div className="select">
          <span>Challenger Sale (default)</span>
          <Ic name="caret-down" size={10} />
        </div>
      </div>
      <div className="notes-cta">
        <button className="btn primary"><Ic name="check" size={13} />Save notes</button>
      </div>
      <div className="notes-foot">
        Notes are injected into the agent's pre-call prompt for the next visit with this client.
      </div>
    </div>
  );
}

function ClientIntel() {
  const KPIS = [
    { l: "Account ARR",       v: "$420k" },
    { l: "Open opportunity",  v: "$185k" },
    { l: "Win probability",   v: "72%" },
    { l: "Last touch",        v: "Today · 09:18" },
    { l: "Next visit",        v: "May 22 · 10:00" },
  ];
  return (
    <div className="dcard">
      <h3>Client intel</h3>
      <p className="intel-summary">
        Acme is a 4-year customer expanding from US-only to EU. Sarah has been the operating champion for 14 months, with a clean track record of internal advocacy. Procurement runs through Michael; Legal (Rita) is risk-averse and slows EU clauses. Recent NPS = 41.
      </p>
      <div className="intel-chips">
        <span className="intel-chip green"><span className="dot" />Champion: Sarah</span>
        <span className="intel-chip cream"><span className="dot" />Eco. buyer: Michael (CFO)</span>
        <span className="intel-chip rose"><span className="dot" />Risk: Rita (Legal)</span>
      </div>
      <div className="kpi-list">
        {KPIS.map((k, i) => (
          <div key={i} className="row">
            <span className="l">{k.l}</span>
            <span className="v">{k.v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function GeneratedPrompts() {
  const [open, setOpen] = useState({ pre: false, post: false });
  return (
    <div className="dcard">
      <h3>Generated prompts</h3>
      <div className={`prompt-row ${open.pre ? "open" : ""}`} onClick={() => setOpen({ ...open, pre: !open.pre })}>
        <span className="tri" />
        <span className="nm">Pre-call prompt</span>
        <span className="kind">Pre</span>
        <button className="copy" aria-label="Copy" onClick={(e) => e.stopPropagation()}><Ic name="invite-alt" size={13} /></button>
      </div>
      <div className={`prompt-row ${open.post ? "open" : ""}`} onClick={() => setOpen({ ...open, post: !open.post })}>
        <span className="tri" />
        <span className="nm">Post-call prompt</span>
        <span className="kind">Post</span>
        <button className="copy" aria-label="Copy" onClick={(e) => e.stopPropagation()}><Ic name="invite-alt" size={13} /></button>
      </div>
    </div>
  );
}

/* ─── App ─── */
function App() {
  return (
    <div className="app detail" data-screen-label="03 Visit Detail">
      <Sidebar active="visits" />
      <div className="main">
        <Header />
        <div className="body">
          <Stepper />
          <div className="detail-grid">
            <div className="detail-col">
              <MetaCard />
              <Attendees />
              <PreCall />
              <PostCall />
              <Debrief />
            </div>
            <div className="detail-side">
              <ManagerNotes />
              <ClientIntel />
              <GeneratedPrompts />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
