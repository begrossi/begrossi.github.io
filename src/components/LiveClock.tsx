"use client";

import { useEffect, useState } from "react";

export default function LiveClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("pt-BR", {
          timeZone: "America/Sao_Paulo",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }),
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (!time) return null;

  return (
    <a
      href="https://maps.google.com/?q=Belo+Horizonte,MG,Brazil"
      target="_blank"
      rel="noopener noreferrer"
      className="hidden whitespace-nowrap text-sm text-fg-3 transition-colors hover:text-accent sm:block"
    >
      Belo Horizonte <span className="font-mono text-xs tabular-nums">{time}</span>
    </a>
  );
}
