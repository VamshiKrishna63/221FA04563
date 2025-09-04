import { useState } from "react";
import { TextField, Button } from "@mui/material";
import axios from "axios";

export default function ShortenPage() {
  const [urls, setUrls] = useState([""]);
  const [results, setResults] = useState([]);

  const handleChange = (i, value) => {
    const newUrls = [...urls];
    newUrls[i] = value;
    setUrls(newUrls);
  };

  const addField = () => {
    if (urls.length < 5) setUrls([...urls, ""]);
  };

  const handleSubmit = async () => {
    const res = await Promise.all(
      urls.map((url) =>
        axios.post("http://localhost:5000/api/shorturls", { url })
      )
    );
    setResults(res.map((r) => r.data));
  };

  return (
    <div className="p-4">
      <h2>Shorten URLs</h2>
      {urls.map((u, i) => (
        <TextField
          key={i}
          value={u}
          onChange={(e) => handleChange(i, e.target.value)}
          label="Enter URL"
          fullWidth
          margin="normal"
        />
      ))}
      <Button onClick={addField}>+ Add another</Button>
      <Button variant="contained" onClick={handleSubmit}>
        Shorten
      </Button>

      <div className="mt-4">
        {results.map((r, i) => (
          <p key={i}>
            Short URL: <a href={r.shortLink}>{r.shortLink}</a> (expires:{" "}
            {new Date(r.expiry).toLocaleString()})
          </p>
        ))}
      </div>
    </div>
  );
}
