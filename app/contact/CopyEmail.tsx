"use client";

import { useState } from "react";

export default function CopyEmail() {
  const [status, setStatus] = useState("");

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText("info@onnanunity.com");
      setStatus("Email address copied.");
    } catch {
      setStatus("Select and copy info@onnanunity.com from the text above.");
    }
  }

  return (
    <>
      <button type="button" className="btn outline" onClick={copyAddress}>
        Copy email address
      </button>
      <span role="status">{status}</span>
    </>
  );
}
