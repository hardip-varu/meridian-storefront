"use client";
import { useState } from "react";
export default function Page() {
  const [ref, setRef] = useState("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");
  const submit = () => {
    if (!ref.trim()) { setError("Order reference is required"); setSaved(""); return; }
    setError(""); setSaved(ref);
  };
  return (<main><h1>Order reference</h1>
    <label htmlFor="order-reference">Order reference (required)</label>
    <input id="order-reference" required value={ref} onChange={(e) => setRef(e.target.value)} />
    <button onClick={submit}>Save order reference</button>
    {error && <p role="alert">{error}</p>}
    <p>{saved}</p></main>);
}
