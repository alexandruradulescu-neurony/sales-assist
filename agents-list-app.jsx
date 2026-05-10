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
        </div>
      </div>

      <div className="hdr-page">
        <div className="title">
          <h1>Agents</h1>
          <span className="sub">12 agents · 4 live · 5 ready</span>
        </div>
        <div></div>
        <div className="actions">
          <button className="btn primary"><Ic name="plus" size={13} /> New agent</button>
        </div>
      </div>
    </>
  );
}

/* ─── Agents table ─── */
const AGENTS = [
  { ini:"AS", av:"cyan",  name:"Alice Smith",   email:"alice.smith@neurony.ro",  status:{label:"Live", cls:"cyan-filled"}, method:"MEDDIC",          today:[2,1,1,1,0,0,0,0], done:1, total:4, success:92, phone:"+1 415 555 1002", last:"2m ago" },
  { ini:"BW", av:"amber", name:"Bob Wilson",    email:"bob.wilson@neurony.ro",   status:{label:"Idle", cls:"cream"},       method:"Challenger Sale", today:[1,1,1,0,0,0,0,0], done:0, total:3, success:78, phone:"+1 415 555 1003", last:"18m ago" },
  { ini:"JD", av:"zinc",  name:"John Doe",      email:"john.doe@neurony.ro",     status:{label:"Ready",cls:"green"},       method:"SPIN Selling",    today:[2,2,1,1,1,0,0,0], done:2, total:5, success:88, phone:"+1 415 555 1001", last:"1h ago" },
  { ini:"PT", av:"cyan",  name:"Priya Tan",     email:"priya.tan@neurony.ro",    status:{label:"Live", cls:"cyan-filled"}, method:"Solution Sell",   today:[2,1,1,0,0,0,0,0], done:1, total:3, success:84, phone:"+1 415 555 1004", last:"4m ago" },
  { ini:"MR", av:"zinc",  name:"Maya Reyes",    email:"maya.reyes@neurony.ro",   status:{label:"Ready",cls:"green"},       method:"MEDDIC",          today:[1,1,1,1,0,0,0,0], done:0, total:4, success:81, phone:"+1 415 555 1005", last:"23m ago" },
  { ini:"DK", av:"amber", name:"Dani Kovács",   email:"dani.kovacs@neurony.ro",  status:{label:"Idle", cls:"cream"},       method:"Challenger Sale", today:[1,1,0,0,0,0,0,0], done:0, total:2, success:70, phone:"+1 415 555 1006", last:"3h ago" },
  { ini:"NL", av:"zinc",  name:"Noah Lindgren", email:"noah.lindgren@neurony.ro",status:{label:"Ready",cls:"green"},       method:"Solution Sell",   today:[2,1,1,1,0,0,0,0], done:1, total:4, success:79, phone:"+1 415 555 1007", last:"42m ago" },
  { ini:"RG", av:"cyan",  name:"Rita Gómez",    email:"rita.gomez@neurony.ro",   status:{label:"Live", cls:"cyan-filled"}, method:"SPIN Selling",    today:[2,2,1,1,1,0,0,0], done:2, total:5, success:90, phone:"+1 415 555 1008", last:"now" },
  { ini:"OS", av:"amber", name:"Omar Suleiman", email:"omar.s@neurony.ro",       status:{label:"Idle", cls:"cream"},       method:"MEDDIC",          today:[1,1,0,0,0,0,0,0], done:0, total:2, success:74, phone:"+1 415 555 1009", last:"5h ago" },
  { ini:"LE", av:"zinc",  name:"Leah Erdös",    email:"leah.erdos@neurony.ro",   status:{label:"Ready",cls:"green"},       method:"Challenger Sale", today:[1,1,1,1,0,0,0,0], done:0, total:4, success:86, phone:"+1 415 555 1010", last:"15m ago" },
  { ini:"TC", av:"cyan",  name:"Theo Câmpean",  email:"theo.c@neurony.ro",       status:{label:"Ready",cls:"green"},       method:"Solution Sell",   today:[1,1,1,0,0,0,0,0], done:0, total:3, success:82, phone:"+1 415 555 1011", last:"1h ago" },
  { ini:"IV", av:"amber", name:"Ines Varga",    email:"ines.varga@neurony.ro",   status:{label:"Idle", cls:"cream"},       method:"MEDDIC",          today:[1,1,1,0,0,0,0,0], done:0, total:3, success:77, phone:"+1 415 555 1012", last:"6h ago" },
];

/* single progress bar: filled portion = done/total */
const Stack = ({ done, total }) => {
  const pct = total > 0 ? (done / total) * 100 : 0;
  return (
    <span className="loadbar" role="img" aria-label={`${done} of ${total} visits complete`}>
      <span className="fill" style={{width: `${pct}%`}} />
    </span>
  );
};

function AgentsTable() {
  return (
    <div className="atable">
      <div className="head">
        <span>Agent</span>
        <span>Methodology</span>
        <span>Today's load</span>
        <span style={{textAlign:"right"}}>Done</span>
        <span style={{textAlign:"right"}}>Success</span>
        <span></span>
      </div>
      {AGENTS.map((a,i)=>(
        <a key={i} href="#" className="row">
          <div className="who">
            <span className={`av ${a.av}`}>{a.ini}</span>
            <div className="ident">
              <span className="nm">{a.name}</span>
              <span className="em">{a.email}</span>
            </div>
          </div>
          <span className="meth-pill">{a.method}</span>
          <Stack done={a.done} total={a.total} />
          <span className="num">{a.done}<span className="dim"> / {a.total}</span></span>
          <span className="num">{a.success}<span className="dim">%</span></span>
          <button className="more" aria-label="More" onClick={(e)=>{e.preventDefault();e.stopPropagation();}}><Ic name="menu-dots" size={14} /></button>
        </a>
      ))}
    </div>
  );
}

function App() {
  return (
    <div className="app" data-screen-label="05 Agents">
      <Sidebar active="agents" />
      <div className="main">
        <Header />
        <div className="body">
          <AgentsTable />
        </div>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
