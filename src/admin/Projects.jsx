
import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  FolderKanban,
  X,
  Image as ImageIcon,
  Video,
  LoaderCircle,
} from "lucide-react";

import "./projects.css";

const API_URL = "http://localhost:5000/api/projects";

// Get saved admin JWT token
const getAdminToken = () => {
  return (
    localStorage.getItem("adminToken") ||
    sessionStorage.getItem("adminToken")
  );
};

const initialForm = {
  title: "",
  category: "VIDEO EDITING",
  type: "Video Editing",
  image: "",
  video: "",
};

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState(initialForm);

  // Fetch all projects
  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch projects");
      }

      setProjects(data.projects || []);
    } catch (error) {
      setError(error.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Open Add Project Modal
  const openAddModal = () => {
    setEditingId(null);
    setFormData(initialForm);
    setError("");
    setSuccess("");
    setIsModalOpen(true);
  };

  // Open Edit Project Modal
  const openEditModal = (project) => {
    setEditingId(project._id);

    setFormData({
      title: project.title || "",
      category: project.category || "VIDEO EDITING",
      type: project.type || "Video Editing",
      image: project.image || "",
      video: project.video || "",
    });

    setError("");
    setSuccess("");
    setIsModalOpen(true);
  };

  // Handle Form Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Add or Update Project
  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = getAdminToken();

    if (!token) {
      setError("Admin session not found. Please login again.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const isEditing = Boolean(editingId);

      const response = await fetch(
        isEditing ? `${API_URL}/${editingId}` : API_URL,
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      setSuccess(
        isEditing
          ? "Project updated successfully!"
          : "Project added successfully!"
      );

      setIsModalOpen(false);
      setFormData(initialForm);
      setEditingId(null);

      await fetchProjects();
    } catch (error) {
      setError(error.message || "Unable to save project.");
    } finally {
      setSaving(false);
    }
  };

  // Delete Project
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) return;

    const token = getAdminToken();

    if (!token) {
      setError("Admin session not found. Please login again.");
      return;
    }

    try {
      setError("");
      setSuccess("");

      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete project.");
      }

      setSuccess("Project deleted successfully!");

      await fetchProjects();
    } catch (error) {
      setError(error.message || "Unable to delete project.");
    }
  };

  return (
    <div className="projects-page">

      {/* Page Heading */}
      <div className="projects-heading">
        <div>
          <p className="projects-eyebrow">PORTFOLIO MANAGEMENT</p>

          <h1>Projects</h1>

          <p className="projects-subtitle">
            Manage and organize your agency portfolio.
          </p>
        </div>

        <button
          className="add-project-btn"
          onClick={openAddModal}
        >
          <Plus size={18} />
          Add Project
        </button>
      </div>

      {/* Project Count */}
      <div className="projects-summary">
        <div className="projects-summary-icon">
          <FolderKanban size={21} />
        </div>

        <div>
          <p>Total Projects</p>
          <h2>{projects.length}</h2>
        </div>
      </div>

      {/* Success and Error Messages */}
      {success && (
        <div className="projects-success">
          {success}
        </div>
      )}

      {error && (
        <div className="projects-error">
          {error}
        </div>
      )}

      {/* Loading State */}
      {loading ? (
        <div className="projects-loading">
          <LoaderCircle className="loading-spinner" size={28} />
          <p>Loading projects...</p>
        </div>
      ) : projects.length === 0 ? (

        /* Empty State */
        <div className="projects-empty">
          <FolderKanban size={40} />

          <h2>No projects yet</h2>

          <p>
            Start building your portfolio by adding your first project.
          </p>

          <button
            className="add-project-btn"
            onClick={openAddModal}
          >
            <Plus size={18} />
            Add Your First Project
          </button>
        </div>

      ) : (

        /* Projects Grid */
        <div className="projects-grid">

          {projects.map((project) => (
            <div className="project-card" key={project._id}>

              <div className="project-image-wrapper">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <div className="project-image-placeholder">
                    <ImageIcon size={35} />
                  </div>
                )}

                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <div className="project-card-content">

                <h3>{project.title}</h3>

                <p>{project.type}</p>

                <div className="project-card-footer">

                  <span className="project-video-info">
                    <Video size={15} />
                    Video attached
                  </span>

                  <div className="project-actions">

                    <button
                      className="project-edit-btn"
                      onClick={() => openEditModal(project)}
                      title="Edit project"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      className="project-delete-btn"
                      onClick={() => handleDelete(project._id)}
                      title="Delete project"
                    >
                      <Trash2 size={16} />
                    </button>

                  </div>
                </div>
              </div>
            </div>
          ))}

        </div>
      )}

      {/* Add / Edit Project Modal */}
      {isModalOpen && (
        <div
          className="project-modal-overlay"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="project-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="project-modal-header">
              <div>
                <h2>
                  {editingId ? "Edit Project" : "Add New Project"}
                </h2>

                <p>
                  Enter your project information below.
                </p>
              </div>

              <button
                type="button"
                className="project-modal-close"
                onClick={() => setIsModalOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="project-form-group">
                <label>Project Title</label>

                <input
                  type="text"
                  name="title"
                  placeholder="Enter project title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="project-form-row">

                <div className="project-form-group">
                  <label>Category</label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="VIDEO EDITING">
                      VIDEO EDITING
                    </option>

                    <option value="ANIMATION">
                      ANIMATION
                    </option>
                  </select>
                </div>

                <div className="project-form-group">
                  <label>Project Type</label>

                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    required
                  >
                    <option value="Video Editing">
                      Video Editing
                    </option>

                    <option value="Animation">
                      Animation
                    </option>
                  </select>
                </div>

              </div>

              <div className="project-form-group">
                <label>Project Image Path</label>

                <input
                  type="text"
                  name="image"
                  placeholder="/images/project-01.jpg"
                  value={formData.image}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="project-form-group">
                <label>Project Video Path</label>

                <input
                  type="text"
                  name="video"
                  placeholder="/videos/video-01.mp4"
                  value={formData.video}
                  onChange={handleChange}
                  required
                />
              </div>

              {error && (
                <div className="projects-error">
                  {error}
                </div>
              )}

              <div className="project-form-actions">

                <button
                  type="button"
                  className="project-cancel-btn"
                  onClick={() => setIsModalOpen(false)}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="add-project-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Project"
                    : "Create Project"}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Projects;
