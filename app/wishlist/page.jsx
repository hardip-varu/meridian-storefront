"use client";

import { useState } from "react";

export default function WishlistPage() {
  const [name, setName] = useState("");
  const [saved, setSaved] = useState("");

  return (
    <main style={{ maxWidth: 480, margin: "40px auto", padding: "0 16px" }}>
      <h1>My wishlist</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (name.trim()) {
            setSaved(name.trim());
            setName("");
          }
        }}
      >
        <label htmlFor="wishlist-item">Coffee you want</label>
        <input
          id="wishlist-item"
          name="wishlist-item"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="For example Kenya AA"
          style={{ display: "block", width: "100%", margin: "8px 0" }}
        />
        <button type="submit">Save to wishlist</button>
      </form>
      {saved ? <p data-testid="wishlist-saved">Saved: {saved}</p> : null}
    </main>
  );
}
