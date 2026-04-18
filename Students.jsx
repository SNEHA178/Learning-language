import { Link } from "react-router-dom";
import students from "../data/students.json";

function Students() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Students List</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "15px"
      }}>
        {students.map(s => (
          <div key={s.id} style={{
            background: "#1e1e1e",
            padding: "15px",
            borderRadius: "10px"
          }}>
            <h3>{s.name}</h3>
            <p>{s.course}</p>
            <Link to={`/students/${s.id}`} style={{ color: "#00adb5" }}>
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Students;