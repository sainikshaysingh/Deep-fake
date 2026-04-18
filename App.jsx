import { useState } from "react";

export default function App() {
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");

  const makeCall = async () => {
    const res = await fetch("http://127.0.0.1:5000/call", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ phone })
    });
    const data = await res.json();
    setMsg("📞 Training call triggered: " + data.sid);
  };

  return (
    <div style={{padding: 20}}>
      <h1>🎭 Social Engineering Training Call (Consent Only)</h1>
      <input
        placeholder="Enter your test number"
        value={phone}
        onChange={(e)=>setPhone(e.target.value)}
      />
      <button onClick={makeCall}>Start Training Call</button>
      <p>{msg}</p>
    </div>
  );
}