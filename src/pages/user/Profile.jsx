import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function Profile() {
  const { user, role } = useContext(AuthContext);

  if (!user) {
    return (
      <div className="p-4 text-sm text-gray-600">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="p-4 space-y-2">
      <h1 className="text-xl font-bold">Profile</h1>
      <div>Name: {user.fullName || user.name}</div>
      <div>Email: {user.email}</div>
      <div>Role: {role}</div>
    </div>
  );
}

