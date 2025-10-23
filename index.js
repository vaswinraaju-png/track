import { useState } from "react";
import axios from "axios";

export default function Home() {
  const [profile, setProfile] = useState(null);

  const fetchProfile = async () => {
    try {
      const res = await axios.get("/api/profile");
      setProfile(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ textAlign: "center", padding: 50, fontFamily: "sans-serif" }}>
      <h1>Zerodha Profile Test</h1>
      <button
        onClick={fetchProfile}
        style={{ padding: "10px 20px", fontSize: 16, cursor: "pointer" }}
      >
        Fetch Profile
      </button>

      {profile && (
        <div style={{ marginTop: 20, textAlign: "left", display: "inline-block" }}>
          <pre>{JSON.stringify(profile, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
