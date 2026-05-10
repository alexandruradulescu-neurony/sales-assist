// Day View — vertical hour strip on the left, day-summary aside on the right with mini-cal + stats.

const DAY_EVENTS = [
  { hour: 9,  events: [{ time: "09:00-10:00", title: "Apex – Q3 Planning", state: "upcoming" }] },
  { hour: 10, events: [] },
  { hour: 11, events: [] },
  { hour: 12, events: [{ time: "12:00-14:00", title: "Robyn / Quorum – Strategy", state: "upcoming" }] },
  { hour: 13, events: [] },
  { hour: 14, events: [] },
  { hour: 15, events: [{ time: "15:00-16:30", title: "Clearwater – Kickoff", state: "replanned" }] },
  { hour: 16, events: [] },
  { hour: 17, events: [{ time: "17:00-18:00", title: "Cobalt – Check-in", state: "upcoming" }] },
  { hour: 18, events: [] },
];

const APRIL_DAYS = (() => {
  // Apr 1 is Wednesday → leading: Mon 30, Tue 31 (dim).
  const out = [];
  out.push({ n: 30, dim: true }, { n: 31, dim: true });
  for (let i = 1; i <= 30; i++) out.push({ n: i });
  // Trailing: Apr 30 is Thursday → Fri 1, Sat 2, Sun 3 (dim).
  out.push({ n: 1, dim: true }, { n: 2, dim: true }, { n: 3, dim: true });
  return out;
})();

const DayView = ({ filter }) => {
  const visible = (state) => filter === "all" || filter === state;
  return (
    <div className="body-day">
      <div className="day-stream">
        {DAY_EVENTS.map((row) => (
          <div key={row.hour} className="hour">
            <div className="label">{String(row.hour).padStart(2,"0")}:00</div>
            <div className="slot">
              {row.events.map((e, i) => (
                <EventChip key={i} event={e} dim={!visible(e.state)} hidePost />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="day-aside">
        <MiniCal month="April 2026" days={APRIL_DAYS} today={16} selected={16} />

        <h3>Day overview</h3>
        <div className="stat"><span>Meetings</span><span className="num">4</span></div>
        <div className="stat"><span>Confirmed</span><span className="dots"><span className="dot cyan"></span><span className="dot cyan"></span><span className="dot cyan"></span></span></div>
        <div className="stat"><span>Replanned</span><span className="dots"><span className="dot red"></span></span></div>

        <h3>Filter</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={{ fontSize: 12, color: "var(--fg-muted)" }}>Tap a state pill in the toolbar to filter the day stream.</span>
        </div>
      </div>
    </div>
  );
};

window.DayView = DayView;
