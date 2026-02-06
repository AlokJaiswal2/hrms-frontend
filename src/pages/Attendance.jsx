import { useEffect, useState } from "react";
import api from "../services/api";

function Attendance() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({
    employeeId: "",
    date: "",
    status: "Present",
  });
  const [loading, setLoading] = useState(false);

  // Fetch employees once
  useEffect(() => {
    api.get("/employees").then((res) => setEmployees(res.data));
  }, []);

  // Fetch attendance when employee changes
  const fetchAttendance = async (employeeId) => {
    if (!employeeId) return;
    setLoading(true);
    const res = await api.get(`/attendance/${employeeId}`);
    setRecords(res.data);
    setLoading(false);
  };

  const handleEmployeeChange = (employeeId) => {
    setSelectedEmployee(employeeId);
    setForm({ ...form, employeeId });
    fetchAttendance(employeeId);
  };

  const submitAttendance = async (e) => {
    e.preventDefault();

    if (!form.employeeId || !form.date) {
      alert("Please select employee and date");
      return;
    }

    await api.post("/attendance", form);
    fetchAttendance(form.employeeId);
  };

  return (
    <div>
      {/* Select Employee */}
      <label>
        <strong>Select Employee:</strong>
      </label>
      <br />
      <select
        value={selectedEmployee}
        onChange={(e) => handleEmployeeChange(e.target.value)}
        style={{ marginBottom: "15px", padding: "5px", width: "250px" }}
      >
        <option value="">-- Select Employee --</option>
        {employees.map((emp) => (
          <option key={emp.id} value={emp.employeeId}>
            {emp.fullName} ({emp.employeeId})
          </option>
        ))}
      </select>

      {/* Mark Attendance */}
      {selectedEmployee && (
        <>
          <h4>Mark Attendance</h4>
          <form onSubmit={submitAttendance} style={{ marginBottom: "20px" }}>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              style={{ marginRight: "10px", padding: "5px" }}
            />

            <select
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value })
              }
              style={{ marginRight: "10px", padding: "5px" }}
            >
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
            </select>

            <button type="submit">Save</button>
          </form>

          {/* Attendance Records */}
          <h4>Attendance Records</h4>

          {loading && <p>Loading attendance...</p>}

          {!loading && records.length === 0 && (
            <p>No attendance records found.</p>
          )}

          {!loading && records.length > 0 && (
            <table border="1" cellPadding="8">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {records.map((rec) => (
                  <tr key={rec.id}>
                    <td>{rec.date}</td>
                    <td>{rec.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}
    </div>
  );
}

export default Attendance;
