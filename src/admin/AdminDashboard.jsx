
import React from "react";
import "./admin.css";
import {
  FolderKanban,
  Users,
  BriefcaseBusiness,
  Globe,
  ArrowUpRight,
  Clock3,
} from "lucide-react";

const stats = [
  {
    title: "Total Projects",
    value: "12",
    change: "Portfolio projects",
    icon: FolderKanban,
  },
  {
    title: "Total Clients",
    value: "08",
    change: "Client relationships",
    icon: Users,
  },
  {
    title: "Active Services",
    value: "06",
    change: "Services offered",
    icon: BriefcaseBusiness,
  },
  {
    title: "Website Status",
    value: "Live",
    change: "Website is operational",
    icon: Globe,
  },
];

const activities = [
  {
    title: "Admin Dashboard",
    description: "Dashboard interface initialized",
    time: "Just now",
    status: "Completed",
  },
  {
    title: "Portfolio Management",
    description: "Project management module planned",
    time: "Upcoming",
    status: "Pending",
  },
  {
    title: "Client Management",
    description: "Client management module planned",
    time: "Upcoming",
    status: "Pending",
  },
];

function AdminDashboard() {
  return (
    <div className="admin-dashboard">

      <div className="dashboard-heading">
        <div>
          <p className="dashboard-eyebrow">OVERVIEW</p>
          <h1>Dashboard</h1>
          <p className="dashboard-subtitle">
            Welcome back! Here's what's happening at ZENWOROX.
          </p>
        </div>

        <div className="dashboard-date">
          <Clock3 size={16} />
          <span>Admin Overview</span>
        </div>
      </div>

      <div className="dashboard-stats">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={index}>
              <div className="stat-card-top">
                <div className="stat-icon">
                  <Icon size={21} />
                </div>

                <ArrowUpRight size={18} className="stat-arrow" />
              </div>

              <p className="stat-title">{stat.title}</p>
              <h2>{stat.value}</h2>
              <p className="stat-change">{stat.change}</p>
            </div>
          );
        })}
      </div>

      <div className="dashboard-bottom">

        <div className="activity-section">
          <div className="section-heading">
            <div>
              <h2>Recent Activity</h2>
              <p>Latest updates from your workspace</p>
            </div>

            <button className="view-all-btn">
              View All
            </button>
          </div>

          <div className="activity-list">
            {activities.map((activity, index) => (
              <div className="activity-item" key={index}>
                <div className="activity-dot"></div>

                <div className="activity-content">
                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>
                </div>

                <div className="activity-meta">
                  <span>{activity.time}</span>
                  <small>{activity.status}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <p>Manage your agency website</p>

          <button>
            <FolderKanban size={18} />
            Manage Projects
            <ArrowUpRight size={16} />
          </button>

          <button>
            <Users size={18} />
            Manage Clients
            <ArrowUpRight size={16} />
          </button>

          <button>
            <BriefcaseBusiness size={18} />
            Manage Services
            <ArrowUpRight size={16} />
          </button>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
