/* eslint-disable */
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
          <div className="toggle">
            <button className="on">All</button>
            <button>Active</button>
            <button>Archived</button>
          </div>
        </div>
        <div className="right">
          <button className="icon-btn" aria-label="Search"><Ic name="search" size={16} /></button>
          <button className="icon-btn" aria-label="Notifications"><Ic name="comment-alt-dots" size={16} /></button>
          <span className="profile">
            <span className="photo">MP</span>
            Mircea Popescu
            <Ic name="caret-down" size={12} />
          </span>
        </div>
      </div>

      <div className="hdr-page">
        <div className="title">
          <h1>Clients</h1>
          <span className="sub">5 clients · 5 with AI summary</span>
        </div>
        <div></div>
        <div className="actions">
          <button className="btn primary"><Ic name="plus" size={13} /> New client</button>
        </div>
      </div>
    </>
  );
}

/* ─── Client rows ─── */
const CLIENTS = [
  { id: "acme",    nm: "Acme Corporation",      dom: "acme.com",            ind: "Manufacturing",         visits: 12, last: "May 8",     agents: 2, ai: true,  crm: true,  synced: { fresh: true,  ago: "12m ago" } },
  { id: "cloud",   nm: "CloudBridge Media",     dom: "cloudbridge.io",      ind: "Media & Entertainment", visits: 7,  last: "May 6",     agents: 1, ai: true,  crm: true,  synced: { fresh: true,  ago: "2h ago" } },
  { id: "global",  nm: "Global Retail Partners",dom: "globalretail.co",     ind: "Retail",                visits: 9,  last: "Apr 30",    agents: 2, ai: true,  crm: false, synced: { fresh: false, ago: "18d ago" } },
  { id: "nexus",   nm: "Nexus Financial",       dom: "nexus-fin.com",       ind: "Financial Services",    visits: 14, last: "May 7",     agents: 3, ai: true,  crm: true,  synced: { fresh: true,  ago: "44m ago" } },
  { id: "techflow",nm: "TechFlow Solutions",    dom: "techflow.dev",        ind: "SaaS",                  visits: 5,  last: "Apr 22",    agents: 1, ai: true,  crm: true,  synced: { fresh: false, ago: "21d ago" } },
];

function ClientRow({ c }) {
  return (
    <div className="ct-row">
      <div className="client">
        <span className="nm">{c.nm}</span>
        <span className="dom">{c.dom}</span>
      </div>
      <div className="industry">{c.ind}</div>
      <div className="visits">
        <span className="n">{c.visits}</span>
        <span className="last">last {c.last}</span>
      </div>
      <div className="agents">{c.agents}</div>
      <div className="intel">
        <span className={`row ai ${c.ai ? "" : "miss"}`}><span className="dot" />AI</span>
        <span className={`row crm ${c.crm ? "" : "miss"}`}><span className="dot" />CRM</span>
      </div>
      <div className={`synced ${c.synced.fresh ? "fresh" : "stale"}`}>
        <span className="dot" />{c.synced.ago}
      </div>
      <button className="more" aria-label="More" onClick={(e) => e.stopPropagation()}>
        <Ic name="menu-dots" size={14} />
      </button>
    </div>
  );
}

function Table() {
  return (
    <div className="ctable">
      <div className="ct-head">
        <span>Client</span>
        <span>Industry</span>
        <span>Visits</span>
        <span>Agents</span>
        <span>Intel</span>
        <span>Last synced</span>
        <span></span>
      </div>
      {CLIENTS.map((c) => <ClientRow key={c.id} c={c} />)}
    </div>
  );
}

/* ─── App ─── */
function App() {
  return (
    <div className="app" data-screen-label="06 Clients">
      <Sidebar active="clients" />
      <div className="main">
        <Header />
        <div className="body">
          <div className="clients-search">
            <Ic name="search" size={16} />
            <input placeholder="Search clients by name, industry, or domain…" />
          </div>
          <Table />
        </div>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
