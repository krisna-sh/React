import React, { useState } from "react";
import axios from "axios";

function ApiCall() {
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState(null);

  async function fetchData() {
    try {
      setError(null);
      const response = await axios.get("http://127.0.0.1:5000/test/json");
      
      setUserData(response.data);
      console.log("Response Received:", response.data);
    } catch (err) {
      setError("Failed to fetch. Check if Flask is running and CORS is enabled.");
      console.error("Axios Error:", err);
    }
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>API Call Component</h1>
      <button onClick={fetchData}>fetch data</button>

      
      {error && <p style={{ color: "red" }}>{error}</p>}

      
      {userData && (
        <div style={{ marginTop: "20px", border: "1px solid white", padding: "10px" }}>
          <p>Name: {userData.name}</p>
          <p>Email: {userData.email}</p>
        </div>
      )}
    </div>
  );
}

export default ApiCall;