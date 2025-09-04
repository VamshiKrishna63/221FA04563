import { useState } from "react";
import { TextField, Button } from "@mui/material";
import axios from "axios";

export default function StatsPage() {
  const [code, setCode] = useState("");
  const [stats, setStats] = useState(null);

  const fetchStats = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/shorturls/${code}`);
      setStats(res.data);
    } catch (err) {
      alert("Error fetching stats");
    }
  };

  return (
    <div className="p-4">
      <h2>URL Statistics</h2>
      <TextField
        label="Enter shortcode"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />
      <Button variant="contained" onClick={fetchStats}>
        Get Stats
      </Button>

      {stats && (
        <div className="mt-4">
          <p>Original URL: {stats.longUrl}</p>
          <p>Clicks: {stats.clicksCount}</p>
          <p>Expiry: {new Date(stats.expiry).toLocaleString()}</p>
          <ul>
            {stats.clicks.map((c, i) => (
              <li key={i}>
                {new Date(c.timestamp).toLocaleString()} - {c.referrer}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
