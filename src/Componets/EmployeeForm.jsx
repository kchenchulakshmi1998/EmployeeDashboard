import { useState, useEffect } from "react";
import './EmployeeForm.css'

export default function EmployeeForm({ initialData, onSave, onCancel }) {

  const [form, setForm] = useState({
    name: "",
    gender: "",
    dob: "",
    state: "",
    active: true,
    image: "",
  });

  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});

  // Load data when editing
  useEffect(() => {
    if (initialData) {
      setForm(initialData);
      setPreview(initialData.image || null);
    }
  }, [initialData]);

  // Validate fields
  const validate = () => {
    let err = {};

    if (!form.name.trim()) err.name = "Full Name is required";
    if (!form.gender) err.gender = "Select gender";
    if (!form.dob) err.dob = "Select DOB";
    if (!form.state) err.state = "Select state";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // Handle change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle image upload
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setForm({ ...form, image: file });

    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSave({
      ...form,
      image: preview
    });

    setForm({
      name: "",
      gender: "",
      dob: "",
      state: "",
      active: true,
      image: ""
    });
    setPreview(null);
  };

  return (
    <div className="employee-form">
      <h3>{initialData ? "Edit Employee" : "Add Employee"}</h3>

      <form onSubmit={handleSubmit}>

        {/* FULL NAME */}
        <label>Full Name</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
        {errors.name && <p className="error">{errors.name}</p>}

        {/* GENDER */}
        <label>Gender</label>
        <select name="gender" value={form.gender} onChange={handleChange}>
          <option value="">Select</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>
        {errors.gender && <p className="error">{errors.gender}</p>}

        {/* DOB */}
        <label>Date of Birth</label>
        <input
          type="date"
          name="dob"
          value={form.dob}
          onChange={handleChange}
        />
        {errors.dob && <p className="error">{errors.dob}</p>}

        {/* STATE */}
        <label>State</label>
        <select name="state" value={form.state} onChange={handleChange}>
          <option value="">Select State</option>
          <option>Tamil Nadu</option>
          <option>Kerala</option>
          <option>Andhra Pradesh</option>
          <option>Telangana</option>
          <option>Hyderbad</option>
        </select>
        {errors.state && <p className="error">{errors.state}</p>}

        {/* IMAGE UPLOAD */}
        <label>Profile Image</label>
        <input type="file" accept="image/*" onChange={handleImage} />

        {preview && (
          <img src={preview} alt="preview" className="preview" />
        )}

        {/* ACTIVE TOGGLE */}
        <label className="status">
          <input
            type="checkbox"
            checked={form.active}
            onChange={() => setForm({ ...form, active: !form.active })}
          />
          {form.active ? " Active" : " Inactive"}
        </label>

        {/* BUTTONS */}
        <div className="form-buttons">
          <button type="submit">
            {initialData ? "Update" : "Save"}
          </button>

          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      


      </form>
    </div>
  );
}
