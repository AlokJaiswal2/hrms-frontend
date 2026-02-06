import { useEffect, useState } from "react";
import api from "../services/api";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    employeeId: "",
    fullName: "",
    email: "",
    department: "",
  });

  // Fetch employees
  const fetchEmployees = async () => {
    try {
      console.log("Fetching employees...");
      setLoading(true);
      const res = await api.get("/employees");
      console.log("Employees fetched:", res.data);
      setEmployees(res.data);
    } catch (err) {
      console.error("Fetch employees failed:", err);
      setError("Unable to load employees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Add employee
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    console.log("Add Employee clicked");
    console.log("Form data:", form);

    try {
      setLoading(true);
      const res = await api.post("/employees", form);
      console.log("Employee added:", res.data);

      setForm({
        employeeId: "",
        fullName: "",
        email: "",
        department: "",
      });

      fetchEmployees();
    } catch (err) {
      console.error("Add employee error:", err.response?.data || err.message);
      setError("Failed to add employee (check console)");
    } finally {
      setLoading(false);
    }
  };

  // Delete employee
  const deleteEmployee = async (id) => {
    try {
      console.log("Deleting employee:", id);
      await api.delete(`/employees/${id}`);
      fetchEmployees();
    } catch (err) {
      console.error("Delete failed:", err);
      setError("Failed to delete employee");
    }
  };

  return (
    <div>
      <h3>Employees</h3>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {loading && <p>Loading...</p>}

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Employee ID"
          value={form.employeeId}
          onChange={(e) =>
            setForm({ ...form, employeeId: e.target.value })
          }
        />

        <input
          placeholder="Full Name"
          value={form.fullName}
          onChange={(e) =>
            setForm({ ...form, fullName: e.target.value })
          }
        />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          placeholder="Department"
          value={form.department}
          onChange={(e) =>
            setForm({ ...form, department: e.target.value })
          }
        />

        <button type="submit" disabled={loading}>
          Add
        </button>
      </form>

      <ul>
        {employees.length === 0 && !loading && (
          <li>No employees found</li>
        )}

        {employees.map((emp) => (
          <li key={emp.id}>
            {emp.fullName} ({emp.department})
            <button onClick={() => deleteEmployee(emp.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Employees;
