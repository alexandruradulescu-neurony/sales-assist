/* eslint-disable */
const { useState } = React;

const Ic = ({ name, size = 16, style, className = "" }) =>
<span className={`ic ic-${name} ${className}`} style={{ width: size, height: size, ...style }} />;


/* ─────────── Sidebar ─────────── */
const SIDEBAR_HREFS = { "dashboard": "Dashboard.html", "visits": "Visits.html", "calendar": "Calendar.html", "live": "LiveAgent.html", "agents": "Agents.html", "clients": "Clients.html", "method": "Methodologies.html", "calls": "Calls.html" };
const NAV_OVERVIEW = [
{ id: "dashboard", label: "Dashboard", icon: "grid" },
{ id: "visits", label: "Visits", icon: "invite-alt", count: 12 },
{ id: "calendar", label: "Calendar", icon: "objects-column" },
{ id: "live", label: "Live Agent", icon: "comment-alt-dots", count: 2 }];

const NAV_MANAGE = [
{ id: "agents", label: "Agents", icon: "id-badge" },
{ id: "clients", label: "Clients", icon: "building" },
{ id: "method", label: "Methodologies", icon: "grid" },
{ id: "calls", label: "Calls", icon: "comment-alt-dots" }];


function Sidebar({ active, setActive }) {
  const Row = (it) =>
  <a key={it.id} href={SIDEBAR_HREFS[it.id]} className={`row ${active === it.id ? "active" : ""}`}
  onClick={() => setActive(it.id)}>
      <span className="iconslot"><Ic name={it.icon} size={18} /></span>
      <span className="label">{it.label}</span>
      {it.count != null && <span className="count">{it.count}</span>}
    </a>;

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
    </aside>);

}

/* ─────────── Header ─────────── */
function Header({ filter, setFilter }) {
  return (
    <>
      <div className="hdr-utility">
        <div className="left">
          <button className="icon-btn" aria-label="Grid"><Ic name="grid" size={16} /></button>
          <div className="weekchip">
            <button className="icon-btn" aria-label="Previous"><Ic name="angle-left" size={14} /></button>
            <span className="lbl">Week 19</span>
            <button className="icon-btn" aria-label="Next"><Ic name="angle-right" size={14} /></button>
          </div>
        </div>
        <div className="center"></div>
        <div className="right">
          <button className="icon-btn" aria-label="Search"><Ic name="search" size={16} /></button>
          <button className="icon-btn" aria-label="Notifications"><Ic name="comment-alt-dots" size={16} /></button>
        </div>
      </div>

      <div className="hdr-page">
        <div className="title">
          <h1>Dashboard</h1>
          <div className="sub">Friday, May 8, 2026</div>
        </div>
        <div className="filters">
          {["All", "Today", "This week", "At risk"].map((f) =>
          <button key={f} className={filter === f ? "on" : ""} onClick={() => setFilter(f)}>{f}</button>
          )}
        </div>
        <div className="actions">
          <button className="btn primary"><Ic name="plus" size={13} /> New visit</button>
        </div>
      </div>
    </>);

}

/* ─────────── Needs Attention ─────────── */
const ALERTS = [
{ lead: "CRM sync pending for TechFlow Solutions", meta: "Last sync 14h ago · 3 records queued" },
{ lead: "Pre-Call missed for Nexus Financial", meta: "Scheduled 09:30 · No answer · Retry suggested" },
{ lead: "Methodology unset on 2 new Visits", meta: "Default to MEDDIC, or assign per Visit" },
{ lead: "Acme Corporation last synced 6 days ago", meta: "Force-sync recommended before today's visit" }];


function NeedsAttention() {
  return (
    <section>
      <div className="needs">
        <div className="ne-head">
          <span className="ttl">Needs Attention <span className="count">{ALERTS.length}</span></span>
          <span className="when">Updated 2 min ago</span>
        </div>
        {ALERTS.map((a, i) =>
        <div className="alert-row" key={i}>
            <span className="ic-wrap"><Ic name="circle-empty" size={12} /></span>
            <div className="body">
              <span className="lead">{a.lead}</span>
              <span className="sep">·</span>
              <span className="meta">{a.meta}</span>
            </div>
            <a className="cta">View →</a>
          </div>
        )}
      </div>
    </section>);

}

/* ─────────── Stat row (§7.5 canonical) ─────────── */
const STATS = [
{ meta: "Today's visits", num: "8 / 14", delta: "57% done" },
{ meta: "Win rate · 7d", num: "64%", delta: "+4 pts" },
{ meta: "Pipeline · open", num: "$2.4M", delta: "+$320k wk" },
{ meta: "Call coverage · 7d", num: "78%", delta: "+5 pts" }];


function StatRow() {
  return (
    <section>
      <div className="stats">
        {STATS.map((s, i) =>
        <div key={i} className={`stat ${s.cls || ""}`}>
            <div className="meta">{s.meta}</div>
            <div className="num">
              {s.num}
              {s.delta && <span className="delta">{s.delta}</span>}
            </div>
          </div>
        )}
      </div>
    </section>);

}

/* ─────────── Agent Readiness (§7.7) ─────────── */
const AGENTS = [
{ av: "a", ini: "AS", name: "Alice Smith",  meth: "MEDDIC",          done: 3, total: 6, success: "82%" },
{ av: "c", ini: "BW", name: "Bob Wilson",   meth: "Challenger Sale", done: 2, total: 4, success: "67%" },
{ av: "b", ini: "JD", name: "John Doe",     meth: "SPIN Selling",    done: 1, total: 5, success: "—"  }];


function AgentReadiness() {
  return (
    <section>
      <div className="section-head">
        <h2>Agent readiness</h2>
        <a className="link">Manage agents</a>
      </div>
      <div className="agents">
        {AGENTS.map((a, i) => {
          const pct = a.total > 0 ? Math.round((a.done / a.total) * 100) : 0;
          return (
            <div key={i} className="agent">
              <div className="top">
                <span className={`av ${a.av}`}>{a.ini}</span>
                <div className="who">
                  <span className="nm">{a.name}</span>
                  <span className="meth">{a.meth}</span>
                </div>
              </div>
              <div className="progress">
                <div className="track"><div className="fill" style={{width: `${pct}%`}} /></div>
                <span className="count">{a.done} / {a.total}</span>
              </div>
              <div className="footer">
                <span className="lbl">Today's visits</span>
                <span className="success">{a.success} success</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>);

}

/* ─────────── This Week + Recent Summaries ─────────── */
const WEEK = [
{ d: "MON", n: 4 }, { d: "TUE", n: 5 }, { d: "WED", n: 6 },
{ d: "THU", n: 7 }, { d: "FRI", n: 8, today: true },
{ d: "SAT", n: 9, weekend: true }, { d: "SUN", n: 10, weekend: true }];


function ThisWeek() {
  return (
    <div className="card week-compact">
      <div className="card-head">
        <span className="ttl">This week</span>
        <span className="meta">May 4 — 10</span>
      </div>
      <div className="kpis">
        <div className="kpi">
          <div className="row">
            <span className="l">Visit Completion</span>
            <span className="r"><span className="v">63%</span></span>
          </div>
          <div className="bar"><span style={{ width: "63%" }} /></div>
          <div className="sub">19 of 30 visits</div>
        </div>
        <div className="kpi">
          <div className="row">
            <span className="l">Call Success</span>
            <span className="r"><span className="v">71%</span></span>
          </div>
          <div className="bar"><span style={{ width: "71%" }} /></div>
          <div className="sub">14 of 19 calls</div>
        </div>
        <div className="kpi">
          <div className="row">
            <span className="l">Booked</span>
            <span className="r"><span className="v">30</span></span>
          </div>
          <div className="sub">across 7 days</div>
        </div>
      </div>
      <div style={{display:"none"}}>
        {WEEK.map((d, i) =>
        <div key={i} className={`dscell ${d.today ? "today" : ""} ${d.weekend ? "weekend" : ""}`}>
            <span className="d">{d.d}</span>
            <span className="n">{d.n}</span>
          </div>
        )}
      </div>
    </div>);

}

/* §7.8 Recent Summaries */
const SUMMARIES = [
{
  av: "a", ini: "AS", name: "Alice Smith", acct: "TechFlow Solutions", when: "Yesterday · 16:30",
  txt: "Demo went well. CTO impressed with API integrations. Wants a proposal by Wednesday. Main concern is data migration from the legacy system.",
  chips: [
  { kind: "WIN SIGNAL", cls: "green" },
  { kind: "NEXT: Proposal", cls: "cream" }]

},
{
  av: "c", ini: "BW", name: "Bob Wilson", acct: "Nexus Financial", when: "Yesterday · 14:00",
  txt: "Rachel confirmed Q3 deadline is firm. Discussed compliance module in detail; will present to the board next week. Concern: data residency requirements for EU.",
  chips: [
  { kind: "RISK: EU Residency", cls: "rose" },
  { kind: "NEXT: Board pitch", cls: "cream" }]

},
{
  av: "b", ini: "JD", name: "John Doe", acct: "Greenleaf Logistics", when: "Wed · 11:15",
  txt: "Discovery uncovered three pain points around route optimisation. Decision-maker is the COO; budget cycle starts in June. Asked for a pilot scoped to 50 trucks.",
  chips: [
  { kind: "WIN SIGNAL", cls: "green" },
  { kind: "NEXT: Pilot scope", cls: "cream" }]

}];


function RecentSummaries() {
  return (
    <div className="card">
      <div className="card-head">
        <span className="ttl">Recent summaries</span>
        <a className="meta" style={{ cursor: "pointer", color: "var(--fg-strong)", textDecoration: "underline", textDecorationColor: "var(--zinc-300)", textUnderlineOffset: "3px" }}>View all</a>
      </div>
      <div className="summaries">
        {SUMMARIES.map((s, i) =>
        <div key={i} className="summary">
            <span className={`av ${s.av}`}>{s.ini}</span>
            <div className="body">
              <div className="head">
                <span>{s.name}</span>
                <span className="arrow" />
                <span className="acct">{s.acct}</span>
                <span className="when">{s.when}</span>
              </div>
              <div className="txt">{s.txt}</div>
              <div className="chips">
                {s.chips.map((c, j) =>
              <span key={j} className={`chip outcome ${c.cls}`}>
                    <span className="dot" />
                    {c.kind}
                  </span>
              )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>);

}

/* ─────────── Today's Timeline ─────────── */
const TODAY = [
{
  time: "08:00–08:30", calls: { pre: "done", post: "todo" },
  av: "c", ini: "BW", agent: "Bob Wilson",
  client: "Atlas Robotics", industry: "Manufacturing",
  meth: "Challenger Sale",
  status: { label: "Complete", cls: "green" }
},
{
  time: "09:00–10:00", calls: { pre: "done", post: "done" },
  av: "a", ini: "AS", agent: "Alice Smith",
  client: "Pioneer Health", industry: "Healthcare SaaS",
  meth: "MEDDIC",
  status: { label: "Complete", cls: "green" }
},
{
  time: "10:30–11:15", calls: { pre: "done", post: "todo" },
  av: "a", ini: "AS", agent: "Alice Smith",
  client: "TechFlow Solutions", industry: "DevOps · Series B",
  meth: "MEDDIC",
  status: { label: "Debrief", cls: "cream" }
},
{
  time: "11:30–12:15", calls: { pre: "live", post: "todo" },
  av: "b", ini: "JD", agent: "John Doe",
  client: "Acme Corporation", industry: "Industrial",
  meth: "SPIN Selling",
  status: { label: "Active", cls: "cyan-filled" },
  now: true
},
{
  time: "13:30–14:30", calls: { pre: "todo", post: "todo" },
  av: "c", ini: "BW", agent: "Bob Wilson",
  client: "Nexus Financial", industry: "Fintech",
  meth: "Challenger Sale",
  status: { label: "Pre-Call", cls: "cyan" }
},
{
  time: "15:00–15:45", calls: { pre: "todo", post: "todo" },
  av: "b", ini: "JD", agent: "John Doe",
  client: "Greenleaf Logistics", industry: "Supply chain",
  meth: "SPIN Selling",
  status: { label: "Planned", cls: "cream" }
},
{
  time: "16:30–17:15", calls: { pre: "todo", post: "todo" },
  av: "a", ini: "AS", agent: "Alice Smith",
  client: "Aurora Insurance", industry: "Insurance",
  meth: "Solution Sell",
  status: { label: "Planned", cls: "cream" }
}];


const callIcon = (state) => {
  if (state === "done") return <Ic name="diamond-check" className="done" size={11} />;
  if (state === "live") return <Ic name="circle-check" className="live" size={11} />;
  return <Ic name="circle-empty" className="todo" size={11} />;
};

function TodaysTimeline() {
  return (
    <section>
      <div className="section-head">
        <h2>Today's timeline</h2>
        <a className="link">Open calendar</a>
      </div>
      <div className="timeline">
        <div className="t-head">
          <span>Time</span>
          <span>Agent</span>
          <span>Client</span>
          <span>Methodology</span>
          <span>Status</span>
          <span></span>
        </div>
        {TODAY.map((r, i) =>
        <div key={i} className={`t-row ${r.now ? "now" : ""}`}>
            <div className="time">
              <span className="hh">{r.time}</span>
              <span className="calls">
                {/* Pre-call = circle, Post-call = diamond per §10 */}
                {r.calls.pre === "done" ?
              <Ic name="circle-check" className="done" size={11} /> :
              r.calls.pre === "live" ?
              <Ic name="circle-check" className="live" size={11} /> :
              <Ic name="circle-empty" className="todo" size={11} />}
                <span>Pre</span>
                <span style={{ color: "var(--zinc-300)" }}>·</span>
                {r.calls.post === "done" ?
              <Ic name="diamond-check" className="done" size={11} /> :
              <Ic name="diamond-empty" className="todo" size={11} />}
                <span>Post</span>
              </span>
            </div>
            <div className="who">
              <span className={`av ${r.av}`}>{r.ini}</span>
              <span className="nm">{r.agent}</span>
            </div>
            <div className="client">
              <span className="nm">{r.client}</span>
              <span className="ind">{r.industry}</span>
            </div>
            <div className="meth">{r.meth}</div>
            <div>
              <span className={`chip ${r.status.cls}`}>
                <span className="dot" />
                {r.status.label}
              </span>
            </div>
            <button className="more" aria-label="More"><Ic name="menu-dots" size={14} /></button>
          </div>
        )}
      </div>
    </section>);

}

/* ─────────── App ─────────── */
function App() {
  const [active, setActive] = useState("dashboard");
  const [filter, setFilter] = useState("Today");
  return (
    <div className="app" data-screen-label="01 Dashboard">
      <Sidebar active={active} setActive={setActive} />
      <div className="main">
        <Header filter={filter} setFilter={setFilter} />
        <div className="body">
          <NeedsAttention />
          <StatRow />
          <AgentReadiness />
          <div className="split">
            <RecentSummaries />
            <ThisWeek />
          </div>
          <TodaysTimeline />
        </div>
      </div>
    </div>);

}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);