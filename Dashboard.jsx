import { Routes, Route, NavLink } from "react-router-dom";

function Profile() {
  return <h3>Profile Page</h3>;
}

function Settings() {
  return <h3>Settings Page</h3>;
}

function Dashboard() {
  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Dashboard</h2>

      <div style={{ margin: "20px" }}>
        <NavLink to="profile" style={{ marginRight: "15px", color: "white" }}>Profile</NavLink>
        <NavLink to="settings" style={{ color: "white" }}>Settings</NavLink>
      </div>

      <Routes>
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
      </Routes>
    </div>
  );
}

export default Dashboard;