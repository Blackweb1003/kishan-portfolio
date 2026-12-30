"use client";

import { useState } from "react";

function enableCopyButton(button: HTMLButtonElement | null) {
  if (button) button.hidden = false;
}

export function CopyEmail({ email, statusClassName }: { email: string; statusClassName: string }) {
  const [status, setStatus] = useState("");

  async function copyEmail() {
    setStatus("");
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email address copied.");
    } catch {
      setStatus("Couldn’t copy automatically. Select and copy the email address above.");
    }
  }

  return (
    <>
      <button ref={enableCopyButton} className="action-link cursor-pointer" type="button" onClick={copyEmail} hidden>
        Copy email
      </button>
      <p className={statusClassName} role="status">{status}</p>
    </>
  );
}
