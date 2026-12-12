
"use client";

import { useEffect } from "react";

let tracked = false;

export function VisitorTracker() {
  useEffect(() => {
    if (tracked) return;

    if (
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1"
    ) return;

    tracked = true;

    let visitorId = null;

    try {
      visitorId = localStorage.getItem("visitor_id");

      if (!visitorId) {
        visitorId = crypto.randomUUID();

        localStorage.setItem(
          "visitor_id",
          visitorId
        );
      }
    } catch {}

    fetch(
      "https://portfolio-tracker.tahermalyek.workers.dev/track",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          visitor_id: visitorId,
          page: window.location.pathname,
          referrer: document.referrer
        }),
        keepalive: true
      }
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Tracking failed");
        }
      })
      .catch((error) => {
        console.warn("Visitor tracking:", error);
      });

  }, []);

  return null;
}
