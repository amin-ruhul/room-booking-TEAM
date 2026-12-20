import { useEffect } from "react";
import HealthBadge from "./HealthBadge.jsx";

const PAGES = {
  book: { path: "/book", nav: "Book", heading: "Book a room" },
  rooms: { path: "/rooms", nav: "Rooms", heading: "Rooms" },
  mine: { path: "/mine", nav: "My bookings", heading: "My bookings" },
};

function pageKeyFor(path) {
  if (path === "/" || path === "/book") return "book";
  if (path === "/rooms") return "rooms";
  if (path === "/mine") return "mine";
  return null;
}

export default function App() {
  const key = pageKeyFor(window.location.pathname);
  const page = key ? PAGES[key] : null;
  const title = page ? page.nav : "Page not found";

  useEffect(() => {
    document.title = `${title} - Room Booker`;
  }, [title]);

  return (
    <>
      <header className="header">
        <span className="brand">Room Booker</span>
        <nav className="nav" aria-label="Main">
          {Object.entries(PAGES).map(([k, p]) => (
            <a
              key={k}
              href={p.path}
              data-testid={`nav-${k}`}
              aria-current={k === key ? "page" : undefined}
            >
              {p.nav}
            </a>
          ))}
        </nav>
        <HealthBadge />
      </header>
      <main className="main">
        {page ? (
          <>
            <h1>{page.heading}</h1>
            <p>Coming soon</p>
          </>
        ) : (
          <>
            <h1>Page not found</h1>
            <p>
              <a href="/book">Go to Book a room</a>
            </p>
          </>
        )}
      </main>
    </>
  );
}
