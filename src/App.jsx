import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";

function App() {
  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <h2 style={{ textAlign: "center" }}>HRMS Lite</h2>
      <p style={{ textAlign: "center", color: "#666" }}>
        Employee Management & Attendance Tracking
      </p>

      {/* Employee Section */}
      <section style={{ marginTop: "30px" }}>
        <h3>Employee Management</h3>
        <Employees />
      </section>

      <hr style={{ margin: "40px 0" }} />

      {/* Attendance Section */}
      <section>
        <h3>Attendance Management</h3>
        <Attendance />
      </section>
    </div>
  );
}

export default App;
