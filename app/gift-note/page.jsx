"use client";

import { useState } from "react";

export default function GiftNotePage() {
  const [name, setName] = useState("");
  const [saved, setSaved] = useState("");

  return (
    <main style={{ maxWidth: 480, margin: "40px auto", padding: "0 16px" }}>
      <h1>Gift note</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (name.trim()) {
            setSaved(name.trim());
            setName("");
          }
        }}
      >
        <label htmlFor="gift-note-item">Your gift message</label>
        <input
          id="gift-note-item"
          name="gift-note-item"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="For example Happy birthday"
          style={{ display: "block", width: "100%", margin: "8px 0" }}
        />
        <button type="submit">Save gift note</button>
      </form>
      {saved ? <p data-testid="gift-note-saved">Saved: {saved}</p> : null}
    </main>
  );
}
