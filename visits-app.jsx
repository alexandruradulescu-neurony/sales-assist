/* eslint-disable */
const { useState } = React;

const Ic = ({ name, size = 16, style, className = "" }) => (
  <span className={`ic ic-${name} ${className}`} style={{ width: size, height: size, ...style }} />
);

/* ─── Sidebar (mirrors Dashboard) ─── */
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

function Sidebar({ active, setActive }) {
  const Row = (it) => (
    <a key={it.id} href={SIDEBAR_HREFS[it.id]} className={`row ${active === it.id ? "active" : ""}`}
       onClick={() => setActive(it.id)}>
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

/* ─── Header rows ─── */
function Header() {
  return (
    <>
      <div className="hdr-utility">
        <div className="left">
          <div className="toggle">
            <button className="on">List</button>
            <button>Board</button>
          </div>
          <button className="icon-btn" aria-label="Grid"><Ic name="grid" size={16} /></button>
        </div>
        <div className="center">
          <button className="icon-btn" aria-label="Previous"><Ic name="angle-left" size={14} /></button>
          <div className="scrub">
            <span>Friday, May 8</span><span className="dim">· Week 19</span>
          </div>
          <button className="icon-btn" aria-label="Next"><Ic name="angle-right" size={14} /></button>
        </div>
        <div className="right">
          <button className="icon-btn" aria-label="Search"><Ic name="search" size={16} /></button>
          <button className="profile">
            <span className="photo">MP</span>
            <span>Mircea Popescu</span>
            <Ic name="caret-down" size={10} />
          </button>
        </div>
      </div>

      <div className="hdr-page">
        <div className="title">
          <h1>Visits</h1>
          <div className="sub">Agent visits for Friday, May 8, 2026</div>
        </div>
        <div className="filters">
          <button className="on">All</button>
          <button>Today</button>
          <button>This week</button>
          <button>At risk</button>
        </div>
        <div className="actions">
          <button className="btn primary"><Ic name="plus" size={14} /> New visit</button>
        </div>
      </div>
    </>
  );
}

/* ─── Stat row ─── */
function StatRow({ rows }) {
  const total    = rows.length;
  const active   = rows.filter(r => r.status.label === "Active");
  const atRisk   = rows.filter(r => r.cancelled || r.crm === "error").length;
  const synced   = rows.filter(r => r.crm === "synced").length;
  const STATS = [
    { meta: "Total Today",  num: total,  sub: "scheduled visits" },
    { meta: "Active Now",   num: active.length, sub: active[0]?.client ?? "none", cls: active.length ? "active" : "", live: !!active.length },
    { meta: "At Risk",      num: atRisk, sub: "cancelled or CRM error" },
    { meta: "CRM Synced",   num: `${synced}/${total}`, sub: total ? `${Math.round(synced/total*100)}% in sync` : "—" },
  ];
  return (
    <section>
      <div className="stats">
        {STATS.map((s, i) => (
          <div key={i} className={`stat ${s.cls || ""}`}>
            {s.live && <span className="livedot" />}
            <div className="meta">{s.meta}</div>
            <div className="num">{s.num}</div>
            <div className="sub">{s.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── Filter bar ─── */
function FilterBar({ agentFilter, setAgentFilter, count, totalCount }) {
  return (
    <section>
      <div className="filterbar">
        <button className="pill" onClick={() => setAgentFilter(agentFilter === "all" ? "mine" : "all")}>
          {agentFilter === "mine" ? "Mircea Popescu" : "All Agents"} <Ic name="caret-down" size={10} />
        </button>
        <button className="pill">All Statuses <Ic name="caret-down" size={10} /></button>
        <button className="pill">All Methodologies <Ic name="caret-down" size={10} /></button>
        <div className="search">
          <Ic name="search" size={14} />
          <input placeholder="Search visits, clients, agents…" />
        </div>
        <span className="meta"><strong>{count}</strong> of <strong>{totalCount}</strong> visits</span>
      </div>
    </section>
  );
}

/* ─── Table ─── */
const ROWS = [
  { time:"08:00–08:45", preDone:true,  postDone:false, av:"c", ini:"BW", agent:"Bob Wilson",   client:"Cascade Health",     industry:"Healthcare SaaS",  meth:"MEDDIC",          calls:{pre:"done",post:"todo"}, status:{label:"Complete", cls:"green"},  crm:"synced"  },
  { time:"08:30–09:15", preDone:true,  postDone:true,  av:"a", ini:"MP", agent:"Mircea Popescu", client:"Redwood Industries", industry:"Manufacturing",    meth:"Challenger Sale", calls:{pre:"done",post:"done"}, status:{label:"Complete", cls:"green"},  crm:"synced"  },
  { time:"09:30–10:15", preDone:false, postDone:false, av:"b", ini:"JD", agent:"John Doe",     client:"Quorum Strategies",  industry:"Consulting",       meth:"SPIN Selling",    calls:{pre:"todo",post:"todo"}, status:{label:"Cancelled",cls:"rose"},   crm:"error",  cancelled:true },
  { time:"10:00–10:45", preDone:true,  postDone:true,  av:"d", ini:"PT", agent:"Priya Tan",    client:"Lodestar Media",     industry:"Adtech",           meth:"Solution Sell",   calls:{pre:"done",post:"done"}, status:{label:"Complete", cls:"green"},  crm:"synced"  },
  { time:"10:30–11:15", preDone:true,  postDone:false, av:"a", ini:"MP", agent:"Mircea Popescu", client:"TechFlow Solutions", industry:"DevOps · Series B",meth:"MEDDIC",          calls:{pre:"done",post:"todo"}, status:{label:"Debrief",  cls:"cream"},  crm:"pending" },
  { time:"11:00–11:30", preDone:false, postDone:false, av:"c", ini:"BW", agent:"Bob Wilson",   client:"Clearwater Energy",  industry:"Utilities",        meth:"Challenger Sale", calls:{pre:"live",post:"todo"}, status:{label:"Pre-Call", cls:"cyan"},   crm:"pending" },
  { time:"11:30–12:15", preDone:true,  postDone:false, av:"b", ini:"JD", agent:"John Doe",     client:"Acme Corporation",   industry:"Industrial",       meth:"SPIN Selling",    calls:{pre:"done",post:"todo"}, status:{label:"Active",   cls:"cyan-filled"}, crm:"synced", now:true },
  { time:"13:30–14:30", preDone:false, postDone:false, av:"c", ini:"BW", agent:"Bob Wilson",   client:"Nexus Financial",    industry:"Fintech",          meth:"Challenger Sale", calls:{pre:"todo",post:"todo"}, status:{label:"Pre-Call", cls:"cyan"},   crm:"synced"  },
  { time:"14:00–14:45", preDone:false, postDone:false, av:"d", ini:"PT", agent:"Priya Tan",    client:"Cobalt Systems",     industry:"Cybersecurity",    meth:"MEDDIC",          calls:{pre:"todo",post:"todo"}, status:{label:"Planned",  cls:"cream"},  crm:"synced"  },
  { time:"15:00–15:45", preDone:false, postDone:false, av:"b", ini:"JD", agent:"John Doe",     client:"Greenleaf Logistics",industry:"Supply chain",     meth:"SPIN Selling",    calls:{pre:"todo",post:"todo"}, status:{label:"Planned",  cls:"cream"},  crm:"synced"  },
  { time:"15:30–16:15", preDone:false, postDone:false, av:"a", ini:"MP", agent:"Mircea Popescu", client:"Apex Robotics",      industry:"Robotics",         meth:"Solution Sell",   calls:{pre:"todo",post:"todo"}, status:{label:"Planned",  cls:"cream"},  crm:"pending" },
  { time:"16:30–17:15", preDone:false, postDone:false, av:"a", ini:"MP", agent:"Mircea Popescu", client:"Summit Capital",     industry:"Private equity",   meth:"MEDDIC",          calls:{pre:"todo",post:"todo"}, status:{label:"Planned",  cls:"cream"},  crm:"synced"  },
];

const PreIcon = (state) => {
  if (state === "done") return <Ic name="circle-check" size={14} />;
  if (state === "live") return <Ic name="circle-check" size={14} />;
  return <Ic name="circle-empty" size={14} />;
};
const PostIcon = (state) => {
  if (state === "done") return <Ic name="diamond-check" size={14} />;
  return <Ic name="diamond-empty" size={14} />;
};

function VisitsTable({ rows }) {
  return (
    <section>
      <div className="vtable">
        <div className="vt-head">
          <span>Time</span>
          <span>Agent</span>
          <span>Client</span>
          <span>Methodology</span>
          <span>Calls</span>
          <span>Status</span>
          <span style={{justifySelf:"center"}}>CRM</span>
          <span></span>
        </div>
        {rows.map((r, i) => {
          return (
            <a key={i} href="VisitDetail.html" className={`vt-row ${r.now ? "now" : ""} ${r.cancelled ? "cancelled" : ""}`}>
              <div className="time">
                <span className="hh">{r.time}</span>
              </div>
              <div className="who">
                <span className={`av ${r.av}`}>{r.ini}</span>
                <span className="nm">{r.agent}</span>
              </div>
              <div className="client">
                <span className="nm">{r.client}</span>
                <span className="ind">{r.industry}</span>
              </div>
              <div><span className="method-pill">{r.meth}</span></div>
              <div className="calls">
                <span className={`seg ${r.calls.pre}`}>{PreIcon(r.calls.pre)}<span>Pre</span></span>
                <span className={`seg ${r.calls.post}`}>{PostIcon(r.calls.post)}<span>Post</span></span>
              </div>
              <div>
                <span className={`chip ${r.status.cls}`}>
                  <span className="dot" />
                  {r.status.label}
                </span>
              </div>
              <div className="crm" style={{justifyContent:"center"}}>
                <span className={`dot ${r.crm}`} aria-label={`CRM ${r.crm}`} />
              </div>
              <button className="more" aria-label="More" onClick={(e)=>{e.preventDefault();e.stopPropagation();}}><Ic name="menu-dots" size={14} /></button>
            </a>
          );
        })}
        <div className="vt-foot">
          <span>Showing <strong style={{color:"var(--fg-strong)"}}>{rows.length}</strong> visits for Friday, May 8</span>
          <div className="pager">
            <button disabled aria-label="Prev"><Ic name="angle-left" size={10} /></button>
            <span style={{padding:"0 8px",color:"var(--fg-strong)"}}>1 / 1</span>
            <button disabled aria-label="Next"><Ic name="angle-right" size={10} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

function App() {
  const [active, setActive] = useState("visits");
  const [agentFilter, setAgentFilter] = useState("mine");
  const filteredRows = agentFilter === "mine"
    ? ROWS.filter(r => r.agent === "Mircea Popescu")
    : ROWS;
  return (
    <div className="app" data-screen-label="02 Visits">
      <Sidebar active={active} setActive={setActive} />
      <div className="main">
        <Header />
        <div className="body">
          <StatRow rows={filteredRows} />
          <FilterBar agentFilter={agentFilter} setAgentFilter={setAgentFilter} count={filteredRows.length} totalCount={ROWS.length} />
          <VisitsTable rows={filteredRows} />
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
