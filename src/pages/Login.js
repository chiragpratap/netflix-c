import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Netflix Clone</h1>

      <button onClick={() => navigate("/home")}>
        Continue as Guest
      </button>
    </div>
  );
}