// Sales Assistant Calendar — primitives (Icon, Pill, Btn, Sidebar, EventChip, MiniCal)

const Icon = ({ name, size = 16, style = {}, className = "" }) => (
  <span
    className={`ic ic-${size} ic-${name} ${className}`}
    style={{ ...style }}
  />
);

const Btn = ({ variant = "secondary", icon, children, className = "", ...rest }) => (
  <button className={`btn ${variant} ${className}`} {...rest}>
    {icon && <Icon name={icon} size={16} />}
    {children}
  </button>
);

const RoundBtn = ({ icon, dark, cyan, ...rest }) => (
  <button className={`btn round ${dark ? "dark" : ""} ${cyan ? "cyan" : ""}`} {...rest}>
    <Icon name={icon} size={16} />
  </button>
);

const SIDEBAR_HREFS = {"dashboard":"Dashboard.html","visits":"Visits.html","calendar":"Calendar.html","live":"LiveAgent.html","agents":"Agents.html","clients":"Clients.html","method":"Methodologies.html","calls":"Calls.html"};
const NAV_TOP = [
  { id: "dashboard", label: "Dashboard", icon: "grid" },
  { id: "visits", label: "Visits", icon: "invite-alt", count: "12" },
  { id: "calendar",  label: "Calendar",  icon: "objects-column" },
  { id: "live",      label: "Live Agent",icon: "comment-alt-dots", count: "2" },
];
const NAV_MGMT = [
  { id: "agents",   label: "Agents",        icon: "id-badge" },
  { id: "clients",  label: "Clients",       icon: "building" },
  { id: "method",   label: "Methodologies", icon: "grid" },
  { id: "calls",    label: "Calls",         icon: "comment-alt-dots" },
];

const Sidebar = ({ active = "calendar", onNavigate = () => {} }) => {
  const Item = (it) => (
    <a key={it.id} href={SIDEBAR_HREFS[it.id]} className={active === it.id ? "active" : ""} onClick={() => onNavigate(it.id)}>
      <Icon name={it.icon} size={18} />
      <span>{it.label}</span>
      {it.count && <span className="count">{it.count}</span>}
    </a>
  );
  return (
    <aside className="sb">
      <div className="brand">
        <span className="mark">S</span>
        <div className="txt">
          <div className="nm">Sales Assistant</div>
          <div className="role">Manager</div>
        </div>
      </div>
      <div className="group"><h4>Overview</h4>{NAV_TOP.map(Item)}</div>
      <div className="group"><h4>Manage</h4>{NAV_MGMT.map(Item)}</div>
      <div className="spacer"></div>
      <div className="group">
        <a><Icon name="menu-dots" size={18} /><span>Settings</span></a>
        <div className="me">
          <span className="av">DC</span>
          <div className="txt">
            <div className="nm">Dan Cantaragiu</div>
            <div className="role">Logout</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

const TopBar = ({ view, onView, label, onPrev, onNext, userName = "Mircea Popescu", userInitials = "MP" }) => (
  <div className="topbar">
    <div className="view-toggle">
      <button className={`opt icon-only ${view === "boards" ? "active" : ""}`} onClick={() => onView("boards")}>
        <Icon name="grid" size={16} />
      </button>
      <button className={`opt ${view === "week" ? "active" : ""}`} onClick={() => onView("week")}>Week</button>
      <button className={`opt ${view === "day" ? "active" : ""}`} onClick={() => onView("day")}>Day</button>
    </div>
    <div className="center">
      <RoundBtn icon="angle-left" onClick={onPrev} />
      <button className="btn secondary">{label}</button>
      <RoundBtn icon="angle-right" onClick={onNext} />
    </div>
    <div className="right">
      <button className="user">
        <span className="av">{userInitials}</span>
        <span className="nm">{userName}</span>
        <Icon name="angle-down" size={16} style={{ color: "var(--fg-muted)" }} />
      </button>
    </div>
  </div>
);

const FilterBar = ({ title, year, filter, onFilter, onNew, onSearch }) => {
  const filters = [
    { id: "all", label: "All", cls: "" },
    { id: "upcoming", label: "Upcoming", cls: "upcoming" },
    { id: "completed", label: "Completed", cls: "completed" },
    { id: "cancelled", label: "Cancelled", cls: "cancelled" },
  ];
  return (
    <div className="filterbar">
      <div className="title-block">
        <span className="month">{title}</span>
        <span className="year">{year} <Icon name="angle-down" size={20} style={{ color: "var(--fg-muted)" }} /></span>
      </div>
      <div className="filter-pills">
        {filters.map((f) => (
          <button
            key={f.id}
            className={`pill ${f.cls} ${filter === f.id ? "active" : ""}`}
            onClick={() => onFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="filter-bar-right">
        <Btn variant="primary" icon="plus" onClick={onNew}>New</Btn>
        <RoundBtn icon="search" onClick={onSearch} />
      </div>
    </div>
  );
};

const EventChip = ({ event, dim = false, short = false, hidePost = false, hidePre = false }) => {
  const checkIcon = event.state === "completed" ? "check" : event.state === "cancelled" ? "ban" : null;
  const checkColor =
    event.state === "completed" ? "var(--event-completed-accent)" :
    event.state === "cancelled" ? "var(--event-cancelled-accent)" : "currentColor";
  return (
    <div className="chip-row">
      {!hidePre && <span className="pre"></span>}
      <div className={`chip ${event.state} ${dim ? "dim" : ""} ${short ? "short" : ""}`} title={`${event.time} · ${event.title}`}>
        <div className="top">
          <span className="time">{event.time}</span>
          {checkIcon && <Icon name={checkIcon} size={12} style={{ color: checkColor }} />}
        </div>
        {!short && <span className="title">{event.title}</span>}
      </div>
      {!hidePost && <span className="post"></span>}
    </div>
  );
};

const MiniCal = ({ month = "April 2026", days, today, selected }) => {
  const headers = ["MON","TUE","WED","THU","FRI","SAT","SUN"];
  return (
    <div className="mini-cal">
      <div className="mc-head">
        <span className="lbl">{month}</span>
        <span className="nav">
          <span className="b"><Icon name="angle-left" size={12} /></span>
          <span className="b"><Icon name="angle-right" size={12} /></span>
        </span>
      </div>
      <div className="mc-grid">
        {headers.map(h => <div key={h} className="c head">{h}</div>)}
        {days.map((d, i) => (
          <div key={i} className={`c ${d.dim ? "dim" : ""} ${d.n === today ? "today" : ""} ${d.n === selected ? "sel" : ""}`}>
            <span>{d.n}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

Object.assign(window, { Icon, Btn, RoundBtn, Sidebar, TopBar, FilterBar, EventChip, MiniCal });
