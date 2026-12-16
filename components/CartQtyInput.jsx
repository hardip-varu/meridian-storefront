"use client";

import { useEffect, useState } from "react";
import { MAX_QTY, isValidQty } from "@/app/providers";

export const QTY_RANGE_MESSAGE = `Enter a quantity from 1 to ${MAX_QTY}`;
export const QTY_MAX_MESSAGE = `Max ${MAX_QTY} per item`;

function messageFor(value) {
  const s = String(value).trim();
  if (/^\d+$/.test(s) && Number(s) > MAX_QTY) return QTY_MAX_MESSAGE;
  return QTY_RANGE_MESSAGE;
}

// Quantity box for one cart line. Valid values (1 to MAX_QTY) are saved as you
// type. Anything else is never saved: the line stays in the cart, a message
// explains the rule, and leaving the box puts back the last valid quantity.
export default function CartQtyInput({ item, updateQty }) {
  const [draft, setDraft] = useState(String(item.qty));
  const [message, setMessage] = useState("");

  useEffect(() => {
    setDraft(String(item.qty));
  }, [item.qty]);

  function handleChange(e) {
    const value = e.target.value;
    setDraft(value);
    if (isValidQty(value)) {
      updateQty(item.id, value);
      setMessage("");
    } else {
      setMessage(messageFor(value));
    }
  }

  function handleBlur() {
    if (!isValidQty(draft)) {
      setMessage(messageFor(draft));
      setDraft(String(item.qty));
    }
  }

  const errorId = `cart-qty-error-${item.id}`;

  return (
    <>
      <input
        type="number"
        min="1"
        max={MAX_QTY}
        value={draft}
        className="field"
        style={{ width: 72, padding: "6px 8px" }}
        data-testid="cart-qty"
        aria-label={`Quantity for ${item.name}`}
        aria-invalid={message ? "true" : undefined}
        aria-describedby={message ? errorId : undefined}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {message && (
        <div
          id={errorId}
          className="error"
          role="alert"
          data-testid="cart-qty-error"
        >
          {message}
        </div>
      )}
    </>
  );
}
