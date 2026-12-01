const items = [
  { label: "Overview", sub: true },
  { label: "My Tasks", sub: true, active: true, badge: 6 },
  { label: "Activity", sub: true },
  { label: "Projects" },
  { label: "Tasks" },
  { label: "Calendar" },
  { label: "Analytics" },
  { label: "Team" },
  { label: "Files" },
  { label: "Integrations" },
  { label: "Settings" },
];

export default function Sidebar() {
  return (
    <aside>
      <div className="logo">⦿ Atlas</div>
      <a>Dashboard <span>⌃</span></a>
      {items.map((i) => (
        <a key={i.label} className={`${i.sub ? "sub " : ""}${i.active ? "active" : ""}`}>
          {i.label}
          {i.badge && <span className="badge">{i.badge}</span>}
        </a>
      ))}
    </aside>
  );
}
