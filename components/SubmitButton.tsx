"use client";

// A submit button for a server-action form that shows the press was taken:
// while the form is sending it is disabled (so a second press cannot send it
// twice), says what is happening, and tells assistive technology it is busy.
import { useFormStatus } from "react-dom";

export default function SubmitButton({ className, style, children, pending: pendingText }: { className?: string; style?: React.CSSProperties; children: React.ReactNode; pending: string }) {
  const { pending } = useFormStatus();
  return (
    <button className={className} style={style} type="submit" disabled={pending} aria-busy={pending || undefined}>
      {pending ? pendingText : children}
    </button>
  );
}
