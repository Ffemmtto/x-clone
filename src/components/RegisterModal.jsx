import "./RegisterModal.css";
import { useState } from "react";
import { api } from "../api";

export default function RegisterModal() {
  const [username, setUsername] = useState("");

  const submit = async () => {
    if (!username) return;

    await api.post("/users", {
      username,
      avatar: "https://i.pravatar.cc/150",
    });

    setUsername("");
  };

  return (
    <div className="register">
      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={submit}>Create</button>
    </div>
  );
}
