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
        </div>
      </div>

      <div className="hdr-page">
        <div className="title">
          <h1>Methodologies</h1>
          <span className="sub">4 methodologies · 3 active</span>
        </div>
        <div></div>
        <div className="actions">
          <button className="btn primary"><Ic name="plus" size={13} /> New methodology</button>
        </div>
      </div>
    </>
  );
}

const METHODOLOGIES = [
  {
    id: "challenger", nm: "Challenger Sale",
    desc: "Disrupt the prospect's worldview with a teaching-led pitch. Reframe a status-quo cost they hadn't considered, then close on a custom path forward.",
    agents: 2, visits: 18, pdf: true, ai: true, status: { label: "Active", cls: "green" },
  },
  {
    id: "meddic", nm: "MEDDIC",
    desc: "Qualify enterprise deals through six gates: Metrics, Economic buyer, Decision criteria, Decision process, Identify pain, and Champion.",
    agents: 1, visits: 12, pdf: true, ai: true, status: { label: "Active", cls: "green" },
  },
  {
    id: "spin", nm: "SPIN Selling", default: true,
    desc: "Run the Situation–Problem–Implication–Need-payoff sequence. Surface implications before pitching outcomes; let the buyer voice their own need.",
    agents: 1, visits: 9,  pdf: false, ai: true, status: { label: "Active", cls: "green" },
  },
  {
    id: "solution", nm: "Solution Sell",
    desc: "Diagnose first, prescribe second. Map the buyer's pain to a configured set of capabilities; quantify the gap between current and target state.",
    agents: 0, visits: 4,  pdf: true, ai: false, status: { label: "Inactive", cls: "inactive" }, inactive: true,
  },
];

const MCard = ({ m }) => {
  return (
    <div className={`mcard ${m.inactive ? "is-inactive" : ""}`}>
      <div className="top">
        <h2>{m.nm}</h2>
        {m.default && <span className="default-badge">Default</span>}
        <span className={`chip ${m.status.cls}`}><span className="dot" />{m.status.label}</span>
      </div>
      <p className="desc">{m.desc}</p>
      <div className="stats">
        <div className="mini">
          <span className="l">Agents</span>
          <span className="v">{m.agents}</span>
        </div>
        <div className="mini">
          <span className="l">Visits</span>
          <span className="v">{m.visits}</span>
        </div>
      </div>
      <div className="indicators">
        <span className={`ind-row ${m.pdf ? "on" : "off"}`}>
          <span className="dot" />{m.pdf ? "PDF attached" : "No PDF"}
        </span>
        <span className={`ind-row ${m.ai ? "on" : "off"}`}>
          <span className="dot" />AI Summary {m.ai ? "on" : "off"}
        </span>
      </div>
      <div className="foot">
        <a className="edit-link">Edit methodology <span className="chev" /></a>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="app" data-screen-label="07 Methodologies">
      <Sidebar active="method" />
      <div className="main">
        <Header />
        <div className="body">
          <div className="method-grid">
            {METHODOLOGIES.map((m) => <MCard key={m.id} m={m} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
