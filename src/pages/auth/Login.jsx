import { useContext, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { login as loginRequest } from "../../api/auth";
import { useToast } from "../../context/ToastContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();
  const { login } = useContext(AuthContext);
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    loginRequest({ email, password })
    .then((res) => {

  console.log("LOGIN RESPONSE:", res.data); // 👈 ADD THIS

  const { jwt, role } = res.data;

  login({
    jwt,
    role,
    email
  });

  showToast("Logged in successfully", "success");
  nav("/");
})

      .catch((error) => {
        console.error("Login error:", error);
        showToast("Failed to login. Please check your credentials.", "error");
      });
  };

  return (
    <div className="p-4 space-y-2"> 
      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          placeholder="Email"
          className="border p-2 w-full"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          placeholder="Password"
          type="password"
          className="border p-2 w-full"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="bg-blue-500 text-white p-2 w-full">Login</button>
      </form>
      <p className="text-center mt-4">
        Don't have an account? <Link to="/register" className="text-blue-500 hover:underline">Register here</Link>
      </p>
    </div>
  );
}
