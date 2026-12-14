"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-US", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: "America/Los_Angeles",
  timeZoneName: "short",
});

export function PacificTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    function update() {
      clearTimeout(timeout);
      if (document.hidden) return;
      setTime(formatter.format(Date.now()));
      timeout = setTimeout(update, 60000 - Date.now() % 60000);
    }
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      clearTimeout(timeout);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return time && <span className="pacific-time">{time}</span>;
}
