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

/* ─── Conversation list ─── */
const PINNED = [
  { id: "p1", ttl: "Pipeline coaching · Q3", ts: "now",
    preview: "Top 5 stalled opportunities — let's review the next-best action for each.",
    cat: "Pipeline", active: true },
  { id: "p2", ttl: "Bob Wilson — Nexus risk", ts: "12m",
    preview: "EU data residency keeps blocking. Want me to draft a counter-proposal?",
    cat: "Team", badge: 2 },
];
const RECENT = [
  { id: "r1", ttl: "TechFlow proposal review", ts: "2h",
    preview: "Drafted v2 with pricing tiers; CTO will see it Wednesday.", cat: "Account" },
  { id: "r2", ttl: "MEDDIC vs SPIN — when?", ts: "Yesterday",
    preview: "For technical buyers with established budget, MEDDIC tends to outperform.", cat: "General" },
  { id: "r3", ttl: "Alice — territory hand-off", ts: "Mon",
    preview: "Maria takes Greenleaf and Cobalt starting May 15.", cat: "Team" },
  { id: "r4", ttl: "Forecast confidence", ts: "Mon",
    preview: "Down-weighting Cascade Health — discovery hasn't surfaced a champion.", cat: "Pipeline" },
  { id: "r5", ttl: "Cobalt — cancel pattern", ts: "Apr 30",
    preview: "Three reschedules in two weeks. Recommend pause-and-requalify.", cat: "Account" },
  { id: "r6", ttl: "Onboarding playbook v4", ts: "Apr 28",
    preview: "Trimmed week-1 to one discovery + one demo + one decision-maker.", cat: "General" },
];

function ConvoRow({ c }) {
  return (
    <div className={`convo ${c.active ? "active" : ""}`}>
      <div className="top">
        <span className="ttl">{c.ttl}</span>
        <span className="ts">{c.ts}</span>
      </div>
      <div className="preview">{c.preview}</div>
      <div className="row-foot">
        <span className="cat">{c.cat}</span>
        {c.badge && <span className="badge">{c.badge}</span>}
      </div>
    </div>
  );
}

function Convos() {
  return (
    <aside className="convos">
      <div className="hd">
        <h2>Conversations</h2>
        <button className="new-btn"><Ic name="plus" size={13} /> New conversation</button>
        <div className="search">
          <Ic name="search" size={14} />
          <input placeholder="Search conversations…" />
        </div>
      </div>
      <div className="sec">Pinned</div>
      <div className="list">{PINNED.map((c) => <ConvoRow key={c.id} c={c} />)}</div>
      <div className="sec">Recent</div>
      <div className="list">{RECENT.map((c) => <ConvoRow key={c.id} c={c} />)}</div>
    </aside>
  );
}

/* ─── Chat header ─── */
function ChatHeader() {
  return (
    <div className="chat-hdr">
      <span className="av">SA</span>
      <div className="info">
        <div className="titlerow">
          <h2>Pipeline coaching · Q3</h2>
          <span className="online"><span className="dot" />Online</span>
        </div>
        <div className="meta">
          <span>Scope · <strong>Pipeline</strong></span>
          <span className="sep">·</span>
          <span>Model · <span className="mono">sa-prime-2</span></span>
          <span className="sep">·</span>
          <span>Tools · <strong>6 enabled</strong></span>
          <span className="sep">·</span>
          <span><strong>4 participants</strong></span>
        </div>
      </div>
      <div className="right">
        <button className="icon-btn" aria-label="Comments"><Ic name="comment-alt-dots" size={14} /></button>
        <button className="icon-btn" aria-label="Resolve"><Ic name="check" size={14} /></button>
        <button className="icon-btn" aria-label="More"><Ic name="menu-dots" size={14} /></button>
      </div>
    </div>
  );
}

/* ─── Stream ─── */
function Stream() {
  return (
    <div className="stream">
      <div className="ctx-chips">
        <span className="ctx-chip crm"><span className="tag">CRM</span>5 opportunities · synced 3m ago</span>
        <span className="ctx-chip calls"><span className="tag">Calls</span>11 transcripts · last 14d</span>
        <span className="ctx-chip notes"><span className="tag">Notes</span>Bob — Nexus debrief, Apr 27</span>
      </div>

      <div className="quick">
        <button className="chip-btn"><Ic name="check" size={12} /> Draft Bob coaching note</button>
        <button className="chip-btn"><Ic name="objects-column" size={12} /> Schedule 1-on-1s</button>
        <button className="chip-btn"><Ic name="grid" size={12} /> Open in pipeline</button>
        <button className="chip-btn"><Ic name="invite-alt" size={12} /> Export CSV</button>
      </div>

      {/* User message */}
      <div className="msg-user">
        <div className="meta">10:46 · You</div>
        <div className="bubble">
          Draft the Bob note. Make it Challenger-style — lead with the EU residency reframe, not the apology. Two paragraphs max.
        </div>
        <div className="av">M</div>
      </div>

      {/* Agent message */}
      <div className="msg-agent">
        <div className="av">SA</div>
        <div className="body">
          <div className="meta"><strong>Sales Assistant</strong><span className="sep">·</span><span>10:46</span><span className="sep">·</span><span>drafting</span></div>
          <div className="agent-card">
            <p><strong>Subject —</strong> Nexus board prep: turning residency from a blocker into a differentiator</p>
            <p>Hi Rachel — most fintechs treat EU data residency as a tax. We treat it as table stakes for serious enterprise FinServ buyers, which is why our Frankfurt region ships with sovereign keys, not a checkbox. The board doesn't need a compliance answer; they need to hear that <strong>Nexus will be the reference customer</strong> that makes the next three EU deals land 30% faster.</p>
            <p>Concrete next step: I'll have a one-pager in your inbox by 9 a.m. Wednesday — same format we used for the Cascade pitch, but reframed around residency-as-leverage. If you want, we can run through it on a 20-minute call before you brief the board.</p>
          </div>
          <div className="msg-actions">
            <button className="pill"><Ic name="check" size={12} /> Send to Bob</button>
            <button className="pill"><Ic name="plus" size={12} /> Tighten further</button>
            <button className="pill"><Ic name="menu-dots" size={12} /> Save to library</button>
          </div>
        </div>
      </div>

      {/* Typing/status */}
      <div className="msg-agent">
        <div className="av">SA</div>
        <div className="body">
          <div className="meta">
            <strong>Sales Assistant</strong><span className="sep">·</span>
            <span>typing</span><span className="sep">·</span>
            <span>using <span className="mono">calls.search</span></span>
          </div>
          <div className="typing-card"><span className="d" /><span className="d" /><span className="d" /></div>
        </div>
      </div>
    </div>
  );
}

/* ─── Composer ─── */
function Composer() {
  const [scope, setScope] = useState("Pipeline");
  return (
    <div className="composer">
      <div className="scope">
        <span className="lbl">Scope</span>
        <div className="pills">
          {["Pipeline","Team","Account","General"].map((s) => (
            <button key={s} className={scope === s ? "on" : ""} onClick={() => setScope(s)}>{s}</button>
          ))}
        </div>
        <div className="right">
          <button className="attach"><Ic name="plus" size={12} /> Attach</button>
        </div>
      </div>
      <textarea placeholder="Ask the agent to coach a rep, draft an email, summarise calls, or query the pipeline…" />
      <div className="foot">
        <div className="icons">
          <button aria-label="Plus"><Ic name="plus" size={14} /></button>
          <button aria-label="Comment"><Ic name="comment-alt-dots" size={14} /></button>
          <button aria-label="Apps"><Ic name="grid" size={14} /></button>
        </div>
        <span className="grounded">Replies are grounded in CRM, calls and notes</span>
        <button className="send"><Ic name="angle-square-right" size={13} /> Send</button>
      </div>
    </div>
  );
}

/* ─── Context rail ─── */
const PARTICIPANTS = [
  { ini: "M",  nm: "You (Maya)",       role: "Manager",        cyan: true },
  { ini: "SA", nm: "Sales Assistant",  role: "Agent · sa-prime-2", online: true, cyan: true },
  { ini: "B",  nm: "Bob Wilson",       role: "AE · Mid-Atlantic" },
  { ini: "A",  nm: "Alice Smith",      role: "AE · Northeast" },
];
const TOOLS = [
  { name: "crm.opportunities", desc: "Read pipeline, stage, ARR",         icon: "grid",              on: true },
  { name: "calls.search",      desc: "Transcripts and call notes",         icon: "comment-alt-dots",  on: true },
  { name: "calendar.read",     desc: "Visits, debriefs, free/busy",        icon: "objects-column",    on: true },
  { name: "agents.coach",      desc: "Drafts coaching notes for reps",     icon: "id-badge",          on: true },
  { name: "docs.write",        desc: "Generates one-pagers and emails",    icon: "comment-alt-dots",  on: true },
  { name: "crm.write",         desc: "Updates stage / next step",          icon: "grid",              on: false },
];
function ContextRail() {
  return (
    <aside className="crail">
      <div>
        <h3>Pipeline snapshot</h3>
        <div className="snap">
          <div className="lead">Q3 · negotiation stage</div>
          <div className="kpi"><span className="l">Open ARR</span><span className="v">$1.45M</span></div>
          <div className="kpi"><span className="l">Stalled ≥ 14d</span><span className="v">5 deals</span></div>
          <div className="kpi"><span className="l">At risk</span><span className="v">$730k</span></div>
          <div className="kpi"><span className="l">Closing this week</span><span className="v">$280k</span></div>
        </div>
      </div>

      <div>
        <h3>Participants</h3>
        <div className="part">
          {PARTICIPANTS.map((p, i) => (
            <div key={i} className="row">
              <span className={`av ${p.cyan ? "cyan" : ""}`}>{p.ini}</span>
              <div className="who">
                <div className="nm">{p.nm}</div>
                <div className="role">{p.role}</div>
              </div>
              {p.online && <span className="stat online">Online</span>}
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3>Agent tools</h3>
        <div className="tools">
          {TOOLS.map((t, i) => (
            <div key={i} className="tool">
              <span className="slot"><Ic name={t.icon} size={14} /></span>
              <div className="meta">
                <div className="nm">{t.name}</div>
                <div className="desc">{t.desc}</div>
              </div>
              <span className={`toggle ${t.on ? "on" : ""}`} />
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

/* ─── App ─── */
function App() {
  return (
    <div className="live-app" data-screen-label="04 Live Agent">
      <Sidebar active="live" />
      <Convos />
      <main className="chat">
        <ChatHeader />
        <Stream />
        <Composer />
      </main>
      <ContextRail />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
