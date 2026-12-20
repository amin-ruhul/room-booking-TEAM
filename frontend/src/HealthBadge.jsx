import { useEffect, useState } from "react";

const TIMEOUT_MS = 5000;

export default function HealthBadge() {
  const [ok, setOk] = useState(null);

  useEffect(() => {
    // One check on load; abort after 5 s so the badge never stays on "Checking API".
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    let active = true;
    fetch("/api/health", { signal: controller.signal })
      .then((r) => active && setOk(r.ok))
      .catch(() => active && setOk(false))
      .finally(() => clearTimeout(timer));
    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  let text = "Checking API";
  let modifier = "";
  if (ok === true) {
    text = "API connected";
    modifier = " badge--ok";
  } else if (ok === false) {
    text = "API not reachable";
    modifier = " badge--down";
  }
  return (
    <span className={`badge${modifier}`} data-testid="health-badge" role="status">
      {text}
    </span>
  );
}
