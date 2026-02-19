import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";  // Add Link import
import { register } from "../../api/auth";
import { useToast } from "../../context/ToastContext";

export default function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("ROLE_CUSTOMER");  // Update default to match enum
  const nav = useNavigate();
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    register({
      fullName,
      email,
      password,
      role,
    })
      .then(() => {
        showToast("Registered successfully. Please login.", "success");
        nav("/login");
      })
      .catch(() => {
        showToast("Failed to register. Please try again.", "error");
      });
  };

  return (
    <div className="p-4 space-y-2">  {/* Wrap in a div for better structure */}
      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          placeholder="Full Name"
          className="border p-2 w-full"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
        <input
          placeholder="Email"
          className="border p-2 w-full"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          placeholder="Password"
          type="password"
          className="border p-2 w-full"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <select
          className="border p-2 w-full"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="ROLE_CUSTOMER">Customer</option>
          <option value="ROLE_ADMIN">Admin</option>
          <option value="ROLE_RESTAURANT_OWNER">Restaurant Owner</option>  // Add this
        </select>
        <button className="bg-green-500 text-white p-2 w-full">
          Register
        </button>
      </form>
      <p className="text-center mt-4">
        Already have an account? <Link to="/login" className="text-blue-500 hover:underline">Login here</Link>
      </p>
    </div>
  );
}
