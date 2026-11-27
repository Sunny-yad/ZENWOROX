
const menuItems = [
  { label: "Overview", icon: "◫" },
  { label: "Projects", icon: "▧" },
  { label: "Clients", icon: "♧" },
  { label: "BTS Gallery", icon: "▣" },
  { label: "Services", icon: "✳" },
  { label: "Website Content", icon: "▤" },
];

function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="admin-sidebar">
      <div className="sidebar-brand">
        <h2>ZENWOROX<span>.</span></h2>
        <p>ADMINISTRATION</p>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-heading">WORKSPACE</p>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <button
              key={item.label}
              className={`sidebar-link ${
                activePage === item.label ? "active" : ""
              }`}
              onClick={() => onNavigate(item.label)}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="sidebar-bottom">
        <div className="admin-profile">
          <div className="profile-avatar">S</div>
          <div>
            <h4>Administrator</h4>
            <p>Super Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
