
import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Sparkles,
  X,
  LoaderCircle,
  Power,
  GripVertical,
} from "lucide-react";

import "./services.css";

const API_URL = "http://localhost:5000/api/services";

const getAdminToken = () => {
  return (
    localStorage.getItem("adminToken") ||
    sessionStorage.getItem("adminToken")
  );
};

const initialForm = {
  title: "",
  description: "",
  icon: "sparkles",
  isActive: true,
  order: 0,
};

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState(initialForm);

  // Fetch all services
  const fetchServices = async () => {
    try {
      setLoading(true);
      setError("");

      const token = getAdminToken();

      if (!token) {
        throw new Error("Admin session not found. Please login again.");
      }

      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch services.");
      }

      setServices(data.services || []);
    } catch (error) {
      setError(error.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // Open Add Service Modal
  const openAddModal = () => {
    setEditingId(null);
    setFormData(initialForm);
    setError("");
    setSuccess("");
    setIsModalOpen(true);
  };

  // Open Edit Service Modal
  const openEditModal = (service) => {
    setEditingId(service._id);

    setFormData({
      title: service.title || "",
      description: service.description || "",
      icon: service.icon || "sparkles",
      isActive: service.isActive ?? true,
      order: service.order ?? 0,
    });

    setError("");
    setSuccess("");
    setIsModalOpen(true);
  };

  // Handle Form Changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        type === "checkbox"
          ? checked
          : name === "order"
          ? Number(value)
          : value,
    }));
  };

  // Add or Update Service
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
          ? "Service updated successfully!"
          : "Service added successfully!"
      );

      setIsModalOpen(false);
      setFormData(initialForm);
      setEditingId(null);

      await fetchServices();
    } catch (error) {
      setError(error.message || "Unable to save service.");
    } finally {
      setSaving(false);
    }
  };

  // Toggle Active / Inactive
  const handleToggleStatus = async (service) => {
    const token = getAdminToken();

    if (!token) {
      setError("Admin session not found. Please login again.");
      return;
    }

    try {
      setError("");
      setSuccess("");

      const updatedService = {
        title: service.title,
        description: service.description,
        icon: service.icon,
        isActive: !service.isActive,
        order: service.order,
      };

      const response = await fetch(`${API_URL}/${service._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updatedService),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update service status.");
      }

      setSuccess(
        `${service.title} is now ${
          updatedService.isActive ? "Active" : "Inactive"
        }.`
      );

      await fetchServices();
    } catch (error) {
      setError(error.message || "Unable to update service status.");
    }
  };

  // Delete Service
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this service?"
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
        throw new Error(data.message || "Failed to delete service.");
      }

      setSuccess("Service deleted successfully!");

      await fetchServices();
    } catch (error) {
      setError(error.message || "Unable to delete service.");
    }
  };

  return (
    <div className="services-page">

      {/* Page Heading */}
      <div className="services-heading">
        <div>
          <p className="services-eyebrow">WEBSITE MANAGEMENT</p>

          <h1>Services</h1>

          <p className="services-subtitle">
            Manage the services displayed on your agency website.
          </p>
        </div>

        <button
          className="add-service-btn"
          onClick={openAddModal}
        >
          <Plus size={18} />
          Add Service
        </button>
      </div>

      {/* Summary Cards */}
      <div className="services-summary-grid">

        <div className="services-summary">
          <div className="services-summary-icon">
            <Sparkles size={21} />
          </div>

          <div>
            <p>Total Services</p>
            <h2>{services.length}</h2>
          </div>
        </div>

        <div className="services-summary">
          <div className="services-summary-icon">
            <Power size={21} />
          </div>

          <div>
            <p>Active Services</p>
            <h2>
              {services.filter((service) => service.isActive).length}
            </h2>
          </div>
        </div>

        <div className="services-summary">
          <div className="services-summary-icon">
            <Power size={21} />
          </div>

          <div>
            <p>Inactive Services</p>
            <h2>
              {services.filter((service) => !service.isActive).length}
            </h2>
          </div>
        </div>

      </div>

      {/* Success and Error Messages */}
      {success && (
        <div className="services-success">
          {success}
        </div>
      )}

      {error && (
        <div className="services-error">
          {error}
        </div>
      )}

      {/* Loading */}
      {loading ? (
        <div className="services-loading">
          <LoaderCircle className="services-spinner" size={28} />
          <p>Loading services...</p>
        </div>
      ) : services.length === 0 ? (

        /* Empty State */
        <div className="services-empty">
          <Sparkles size={40} />

          <h2>No services yet</h2>

          <p>
            Add your first service to start managing your agency offerings.
          </p>

          <button
            className="add-service-btn"
            onClick={openAddModal}
          >
            <Plus size={18} />
            Add Your First Service
          </button>
        </div>

      ) : (

        /* Services Grid */
        <div className="services-grid">

          {services.map((service) => (
            <div className="service-card" key={service._id}>

              <div className="service-card-top">
                <div className="service-icon">
                  <Sparkles size={23} />
                </div>

                <span
                  className={
                    service.isActive
                      ? "service-status active"
                      : "service-status inactive"
                  }
                >
                  {service.isActive ? "Active" : "Inactive"}
                </span>
              </div>

              <div className="service-card-content">
                <h3>{service.title}</h3>

                <p>
                  {service.description || "No description added yet."}
                </p>
              </div>

              <div className="service-card-meta">
                <span>
                  <GripVertical size={15} />
                  Order: {service.order}
                </span>

                <span>
                  Icon: {service.icon}
                </span>
              </div>

              <div className="service-card-footer">

                <button
                  className="service-toggle-btn"
                  onClick={() => handleToggleStatus(service)}
                  title={
                    service.isActive
                      ? "Deactivate service"
                      : "Activate service"
                  }
                >
                  <Power size={15} />
                  {service.isActive ? "Deactivate" : "Activate"}
                </button>

                <div className="service-actions">

                  <button
                    className="service-edit-btn"
                    onClick={() => openEditModal(service)}
                    title="Edit service"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    className="service-delete-btn"
                    onClick={() => handleDelete(service._id)}
                    title="Delete service"
                  >
                    <Trash2 size={16} />
                  </button>

                </div>
              </div>

            </div>
          ))}

        </div>
      )}

      {/* Add / Edit Service Modal */}
      {isModalOpen && (
        <div
          className="service-modal-overlay"
          onClick={() => !saving && setIsModalOpen(false)}
        >
          <div
            className="service-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="service-modal-header">
              <div>
                <h2>
                  {editingId ? "Edit Service" : "Add New Service"}
                </h2>

                <p>
                  Enter your service details below.
                </p>
              </div>

              <button
                type="button"
                className="service-modal-close"
                onClick={() => setIsModalOpen(false)}
                disabled={saving}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="service-form-group">
                <label>Service Title</label>

                <input
                  type="text"
                  name="title"
                  placeholder="e.g. Video Editing"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="service-form-group">
                <label>Description</label>

                <textarea
                  name="description"
                  placeholder="Describe what this service offers..."
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                />
              </div>

              <div className="service-form-row">

                <div className="service-form-group">
                  <label>Icon Name</label>

                  <input
                    type="text"
                    name="icon"
                    placeholder="sparkles"
                    value={formData.icon}
                    onChange={handleChange}
                  />
                </div>

                <div className="service-form-group">
                  <label>Display Order</label>

                  <input
                    type="number"
                    name="order"
                    min="0"
                    value={formData.order}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <label className="service-checkbox-label">
                <input
                  type="checkbox"
                  name="isActive"
                  checked={formData.isActive}
                  onChange={handleChange}
                />

                <span>Show this service as active</span>
              </label>

              {error && (
                <div className="services-error">
                  {error}
                </div>
              )}

              <div className="service-form-actions">

                <button
                  type="button"
                  className="service-cancel-btn"
                  onClick={() => setIsModalOpen(false)}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="add-service-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Service"
                    : "Create Service"}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Services;
