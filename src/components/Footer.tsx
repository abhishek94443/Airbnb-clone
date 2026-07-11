"use client";
import { useEffect, useState } from "react";

export default function Footer() {
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const handleToast = (e: any) => {
      setToastMessage(e.detail);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    };
    window.addEventListener("showToast", handleToast);
    return () => window.removeEventListener("showToast", handleToast);
  }, []);

  return (
    <div aria-live="polite" className={`_uBUTcH ${showToast ? "_slbRnI" : ""}`} id="_uBUTcH" role="status">
      {toastMessage}
    </div>
  );
}
