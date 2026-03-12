
"use client";

import { useEffect } from "react";

export default function WidgetScript() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://caappay.com/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return null;
}