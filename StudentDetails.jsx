import { useParams, useNavigate } from "react-router-dom";

function StudentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Student ID: {id}</h2>

      <button onClick={() => navigate(-1)} style={{ marginTop: "20px" }}>
        Back
      </button>
    </div>
  );
}

export default StudentDetails;