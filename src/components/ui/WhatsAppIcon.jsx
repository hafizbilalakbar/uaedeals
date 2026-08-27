import React from "react";

/**
 * WhatsApp glyph used to indicate "connect through WhatsApp".
 * UAE Deals is an independent community network and is not affiliated with
 * or operated by WhatsApp.
 */
export default function WhatsAppIcon({ className = "h-5 w-5", strokeWidth = 1.8 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 3.2a8.8 8.8 0 0 0-7.57 13.2L3.2 20.8l4.55-1.19A8.8 8.8 0 1 0 12 3.2Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M9.2 8.6c.3 0 .6.4.8 1 .2.6.4 1.1-.2 1.6-.2.2-.3.4-.2.6.2.6.9 1.7 1.9 2.4 1 .7 1.8 1 2.2 1 .3 0 .5-.1.7-.4l.9-1.2c.2-.2.5-.2.8-.1l1.6.8c.4.2.6.4.5.7-.1.8-1 2-1.7 2.1-.8.2-1.7.3-3.4-.7-2-1.2-3.4-3-3.8-4.1-.2-.5-.2-1-.3-1.4-.1-.5-.2-1.2-.4-1.3 0-.1 0-.2.1-.3.2-.2.7-.6 1-.6Z"
        fill="currentColor"
        opacity="0.9"
      />
    </svg>
  );
}