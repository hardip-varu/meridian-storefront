"use client";
import { useState } from "react";
export default function Page() {
  const [order, setOrder] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState("");
  const submit = () => {
    const e = {};
    if (!order.trim()) e.order = "Order number is required";
    if (!/^\S+@\S+\.\S+$/.test(email)) e.email = "Enter a valid email address";
    if (!reason) e.reason = "Select a return reason";
    setErrors(e);
    setDone(Object.keys(e).length ? "" : `Return request submitted for order ${order}`);
  };
  return (<main><h1>Return request</h1>
    <label htmlFor="return-order">Order number (required)</label>
    <input id="return-order" value={order} onChange={(ev) => setOrder(ev.target.value)} />
    {errors.order && <p role="alert">{errors.order}</p>}
    <label htmlFor="return-email">Email address (required)</label>
    <input id="return-email" type="email" value={email} onChange={(ev) => setEmail(ev.target.value)} />
    {errors.email && <p role="alert">{errors.email}</p>}
    <label htmlFor="return-reason">Return reason (required)</label>
    <select id="return-reason" value={reason} onChange={(ev) => setReason(ev.target.value)}>
      <option value="">Select a reason</option>
      <option value="damaged">Item arrived damaged</option>
      <option value="wrong">Wrong item received</option>
      <option value="other">Changed my mind</option>
    </select>
    {errors.reason && <p role="alert">{errors.reason}</p>}
    <button onClick={submit}>Submit return request</button>
    {done && <p role="status">{done}</p>}</main>);
}
