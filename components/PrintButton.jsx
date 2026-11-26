"use client";

// Opens the print dialog; the print styles show only Home, About and Experience.
export default function PrintButton({ className = "btn btn-ghost", children }) {
  return (
    <button type="button" onClick={() => window.print()} className={className}>
      {children}
    </button>
  );
}
