import React, { useState } from "react";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    dob: "",
    email: "",
    phone: "",
    department: "",
  });

  const departments = [
    "Select department",
    "Engineering",
    "Marketing",
    "Finance",
    "Human Resources",
    "Sales",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Registration Data:\n" + JSON.stringify(form, null, 2));
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2>Registration Form</h2>

        <label>
          Name:
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </label>

        <label>
          Date of Birth:
          <input
            type="date"
            name="dob"
            value={form.dob}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </label>

        <label>
          Phone Number:
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            pattern="[0-9]{10}"
            title="Enter 10 digit phone number"
            required
            style={styles.input}
          />
        </label>

        <label>
          Department:
          <select
            name="department"
            value={form.department}
            onChange={handleChange}
            required
            style={styles.input}
          >
            {departments.map((dep, i) => (
              <option key={i} value={i === 0 ? "" : dep} disabled={i === 0}>
                {dep}
              </option>
            ))}
          </select>
        </label>

        <button type="submit" style={styles.button}>
          Register
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f0f2f5",
  },
  form: {
    background: "white",
    padding: 24,
    borderRadius: 8,
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    width: 320,
    display: "flex",
    flexDirection: "column",
    gap: 14,
  },
  input: {
    marginTop: 6,
    padding: 8,
    borderRadius: 4,
    border: "1px solid #ccc",
    width: "100%",
    boxSizing: "border-box",
  },
  button: {
    marginTop: 12,
    padding: 10,
    backgroundColor: "#007bff",
    border: "none",
    borderRadius: 6,
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
