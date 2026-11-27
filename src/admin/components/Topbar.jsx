
function Topbar({ activePage }) {
  return (
    <header className="admin-topbar">
      <div className="topbar-left">
        <p className="topbar-breadcrumb">
          Dashboard <span>/</span> {activePage}
        </p>
        <h1>{activePage}</h1>
      </div>

      <div className="topbar-right">
        <span className="website-status">
          <span className="status-dot"></span>
          Website Admin
        </span>

        <button
          className="view-website-btn"
          onClick={() => window.open("/", "_blank")}
        >
          View Website ↗
        </button>

        <div className="topbar-avatar">S</div>
      </div>
    </header>
  );
}

export default Topbar;
