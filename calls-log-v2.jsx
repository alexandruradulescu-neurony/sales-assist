/* eslint-disable */
const Ic = ({ name, size = 16, style, className = "" }) => (
  <span className={`ic ic-${name} ${className}`} style={{ width: size, height: size, ...style }} />
);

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

function Header({ agentFilter, setAgentFilter }) {
  return (
    <>
      <div className="hdr-utility">
        <div className="left">
          <div className="toggle">
            <button className="on">All</button>
            <button>Active</button>
            <button>Archived</button>
          </div>
        </div>
        <div className="right">
          <button className="icon-btn" aria-label="Search"><Ic name="search" size={16} /></button>
          <button className="icon-btn" aria-label="Notifications"><Ic name="comment-alt-dots" size={16} /></button>
          <span className="profile" onClick={() => setAgentFilter(agentFilter === "all" ? "mine" : "all")} style={{cursor:"pointer"}}>
            <span className="photo">{agentFilter === "mine" ? "MP" : "≡"}</span>
            {agentFilter === "mine" ? "Mircea Popescu" : "All Agents"}
            <Ic name="caret-down" size={12} />
          </span>
        </div>
      </div>

      <div className="hdr-page">
        <div className="title">
          <h1>Calls</h1>
          <span className="sub">14 calls</span>
        </div>
        <div className="filters">
          <button className="on">Today</button>
          <button>This week</button>
          <button>This month</button>
          <button>All time</button>
        </div>
        <div className="actions">
          <button className="toggle-cta">Show upcoming <Ic name="check" size={14} /></button>
        </div>
      </div>
    </>
  );
}

const STATS = [
  { l: "Today",        v: 6,    delta: "6 of 14 this week" },
  { l: "Active Now",   v: 1,    active: true, delta: "Nexus Financial — Pre" },
  { l: "Completed",    v: 7,    delta: "avg 6m 24s" },
  { l: "Connect Rate", v: "78%", delta: "2 no-answer / 1 failed" },
];

function Stats() {
  return (
    <div className="stats-5">
      {STATS.map((s, i) => (
        <div key={i} className={`scard ${s.active ? "active" : ""}`}>
          <span className="l">{s.l}</span>
          <span className="v">{s.v}</span>
          {s.delta && <span className="delta">{s.delta}</span>}
        </div>
      ))}
    </div>
  );
}

function Filters() {
  return (
    <div className="filter-bar">
      <button className="fpill">All statuses <Ic name="caret-down" size={10} /></button>
      <button className="fpill">All phases   <Ic name="caret-down" size={10} /></button>
      <button className="fpill">All agents   <Ic name="caret-down" size={10} /></button>
    </div>
  );
}

const CALLS = [
  { date: "May 8", hh: "13:42", agent: { ini: "JD", cls: "zinc",  nm: "Mircea Popescu" },     ctx: "Acme Corporation",       phase: "Post", status: { label: "Completed", cls: "green" },     details: "Transcript" },
  { date: "May 8", hh: "12:24", agent: { ini: "JD", cls: "zinc",  nm: "Mircea Popescu" },     ctx: "Acme Corporation",       phase: "Post", status: { label: "Completed", cls: "green" },     details: "Transcript" },
  { date: "May 8", hh: "11:08", agent: { ini: "AS", cls: "cyan",  nm: "Alice Smith" },  ctx: "Nexus Financial",        phase: "Pre",  status: { label: "Active",    cls: "cyan-filled" }, details: "Live" },
  { date: "May 8", hh: "10:46", agent: { ini: "BW", cls: "amber", nm: "Bob Wilson" },   ctx: "TechFlow Solutions",     phase: "Pre",  status: { label: "Scheduled", cls: "cream" },      details: "—" },
  { date: "May 8", hh: "10:18", agent: { ini: "JD", cls: "zinc",  nm: "Mircea Popescu" },     ctx: "Acme Corporation",       phase: "Pre",  status: { label: "Completed", cls: "green" },     details: "Transcript" },
  { date: "May 8", hh: "09:32", agent: { ini: "AS", cls: "cyan",  nm: "Alice Smith" },  ctx: "CloudBridge Media",      phase: "Pre",  status: { label: "No answer", cls: "rose" },      details: "—" },
  { date: "May 8", hh: "09:14", agent: { ini: "BW", cls: "amber", nm: "Bob Wilson" },   ctx: "Global Retail Partners", phase: "Pre",  status: { label: "Scheduled", cls: "cream" },      details: "—" },
  { date: "May 7", hh: "16:48", agent: { ini: "JD", cls: "zinc",  nm: "Mircea Popescu" },     ctx: "Nexus Financial",        phase: "Post", status: { label: "Completed", cls: "green" },     details: "Transcript" },
  { date: "May 7", hh: "16:02", agent: { ini: "AS", cls: "cyan",  nm: "Alice Smith" },  ctx: "Nexus Financial",        phase: "Post", status: { label: "Completed", cls: "green" },     details: "Transcript" },
  { date: "May 7", hh: "15:24", agent: { ini: "BW", cls: "amber", nm: "Bob Wilson" },   ctx: "CloudBridge Media",      phase: "Post", status: { label: "Failed",    cls: "rose" },      details: "—" },
  { date: "May 7", hh: "14:50", agent: { ini: "JD", cls: "zinc",  nm: "Mircea Popescu" },     ctx: "TechFlow Solutions",     phase: "Pre",  status: { label: "Completed", cls: "green" },     details: "Transcript" },
  { date: "May 7", hh: "14:12", agent: { ini: "AS", cls: "cyan",  nm: "Alice Smith" },  ctx: "Global Retail Partners", phase: "Post", status: { label: "Completed", cls: "green" },     details: "Transcript" },
  { date: "May 7", hh: "11:36", agent: { ini: "BW", cls: "amber", nm: "Bob Wilson" },   ctx: "Acme Corporation",       phase: "Pre",  status: { label: "Scheduled", cls: "cream" },      details: "—" },
  { date: "May 7", hh: "10:08", agent: { ini: "AS", cls: "cyan",  nm: "Alice Smith" },  ctx: "Nexus Financial",        phase: "Pre",  status: { label: "Scheduled", cls: "cream" },      details: "—" },
];

function Table({ rows }) {
  return (
    <div className="calltable">
      <div className="head">
        <span>Time</span>
        <span>Agent</span>
        <span>Context</span>
        <span>Phase</span>
        <span>Status</span>
        <span>Details</span>
      </div>
      {rows.map((c, i) => (
        <div key={i} className="row">
          <div className="time">
            <span className="d">{c.date}</span>
            <span className="h">{c.hh}</span>
          </div>
          <div className="who">
            <span className={`av ${c.agent.cls}`}>{c.agent.ini}</span>
            <span className="nm">{c.agent.nm}</span>
          </div>
          <a className="ctx-link">{c.ctx}</a>
          <span className={`phase-pill ${c.phase.toLowerCase()}`}>{c.phase}</span>
          <span className={`chip ${c.status.cls}`}><span className="dot" />{c.status.label}</span>
          {c.details === "—" ? (
            <span className="details dim">—</span>
          ) : c.details === "Live" ? (
            <span className="details"><span className="tri" />Listen live</span>
          ) : (
            <span className="details"><span className="tri" />Transcript</span>
          )}
        </div>
      ))}
    </div>
  );
}

function App() {
  const [agentFilter, setAgentFilter] = React.useState("all");
  const filteredCalls = agentFilter === "mine"
    ? CALLS.filter(c => c.agent.nm === "Mircea Popescu")
    : CALLS;
  return (
    <div className="app" data-screen-label="08 Calls">
      <Sidebar active="calls" />
      <div className="main">
        <Header agentFilter={agentFilter} setAgentFilter={setAgentFilter} />
        <div className="body">
          <Stats />
          <Filters />
          <Table rows={filteredCalls} />
        </div>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
