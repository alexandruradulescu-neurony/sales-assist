// Week View — 7-column day grid, two rows: prev week (Mon 30 → Sun 5) and this week (Mon 6 → Sun 12),
// plus the highlighted "this week" row (Mon 13 → Sun 19) at the bottom.

const WEEK_DATA = [
  { week: 0, label: null, days: [
    { dow: "MON", n: 30, events: [] },
    { dow: "TUE", n: 31, events: [] },
    { dow: "WED", n: 1,  events: [] },
    { dow: "THU", n: 2,  events: [] },
    { dow: "FRI", n: 3,  events: [] },
    { dow: "SAT", n: 4,  events: [] },
    { dow: "SUN", n: 5,  events: [] },
  ]},
  { week: 1, label: null, days: [
    { dow: "MON", n: 6,  events: [
      { time: "09:00-10:00", title: "Cascade — Re...", state: "cancelled" },
      { time: "10:00-11:00", title: "Ardent — Demo", state: "completed" },
    ] },
    { dow: "TUE", n: 7,  events: [
      { time: "12:00-14:00", title: "NorthGate – Discovery", state: "completed" },
    ] },
    { dow: "WED", n: 8,  events: [] },
    { dow: "THU", n: 9,  events: [
      { time: "09:00-10:00", title: "Lodestar – Sync", state: "completed" },
      { time: "15:00-18:00", title: "Clearwater – Kickoff", state: "replanned" },
      { time: "18:00-20:00", title: "Summit — Check-in", state: "cancelled" },
    ] },
    { dow: "FRI", n: 10, events: [
      { time: "10:00-12:00", title: "Cobalt – Check-in", state: "completed" },
      { time: "17:00-19:00", title: "Redwood – Pipeline Review", state: "completed" },
    ] },
    { dow: "SAT", n: 11, events: [] },
    { dow: "SUN", n: 12, events: [] },
  ]},
  { week: 2, label: "THIS WEEK", days: [
    { dow: "MON", n: 13, events: [
      { time: "09:00-10:00", title: "Lodestar – Sync", state: "cancelled" },
    ] },
    { dow: "TUE", n: 14, events: [
      { time: "15:00-18:00", title: "—", state: "replanned" },
    ] },
    { dow: "WED", n: 15, events: [] },
    { dow: "THU", n: 16, today: true, events: [
      { time: "09:00-10:00", title: "Apex – Q3 Planning", state: "upcoming" },
      { time: "12:00-14:00", title: "Robyn / Quorum – Strategy", state: "upcoming" },
    ] },
    { dow: "FRI", n: 17, events: [
      { time: "09:00-11:00", title: "Titan – Morning Brief", state: "upcoming" },
      { time: "12:00-15:00", title: "Horizon – Pipeline Review", state: "upcoming" },
    ] },
    { dow: "SAT", n: 18, events: [] },
    { dow: "SUN", n: 19, events: [] },
  ]},
];

const WeekView = ({ filter }) => {
  const visible = (state) => filter === "all" || filter === state;
  return (
    <div className="body-week">
      {WEEK_DATA.map((row) => (
        <div key={row.week} className={`week-row ${row.label ? "this-week" : ""}`}>
          {row.days.map((d, i) => (
            <div key={i} className="day-cell">
              <div className="head">
                <span>{d.dow}</span>
                <span className={`num ${d.today ? "today" : ""}`}>{d.n}</span>
              </div>
              {d.events.length === 0 ? (
                <div className="empty">No events</div>
              ) : (
                d.events.map((e, j) => (
                  <EventChip
                    key={j}
                    event={e}
                    dim={!visible(e.state)}
                    short
                  />
                ))
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

window.WeekView = WeekView;
