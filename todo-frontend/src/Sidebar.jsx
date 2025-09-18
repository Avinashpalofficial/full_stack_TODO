import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom";

// SidebarExample.jsx  (React + Tailwind)
export function Sidebar() {
  const [open, setOpen] = useState(false);
  const SidebarRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (
        SidebarRef.current &&
        !SidebarRef.current.contains(e.target) &&
        open
      ) {
        setOpen(false);
      }
    }
    function handleEsc(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [open]);
  return (
    <div>
      {/* toggle button */}
      <button
        onClick={() => setOpen(true)}
        className="bg-blue-600"
        aria-expanded={open}
      >
        open sidebar
      </button>

      <div
        className={`fixed inset-0 z-40 transition-opacity  ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        {/* sidebar */}

        <aside
          ref={SidebarRef}
          aria-modal="true"
          className={`fixed left-0 top-0 h-full w-64 bg-white shadow-xl transform transition-transform duration-300 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center border-b">
            <h1>Avinash sidebar</h1>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="p-2"
            >
              {" "}
              ✕{" "}
            </button>
          </div>

         <nav className="p-4 space-y-2">
  <Link
    to="/inbox"
    onClick={() => setOpen(false)}
    className="block p-2 rounded hover:bg-gray-100"
  >
    Inbox
  </Link>

  <Link
    to="/today"
    onClick={() => setOpen(false)}
    className="block p-2 rounded hover:bg-gray-100"
  >
    Today
  </Link>

  <Link
    to="/upcoming"
    onClick={() => setOpen(false)}
    className="block p-2 rounded hover:bg-gray-100"
  >
    Upcoming
  </Link>

  <Link
    to="/completed"
    onClick={() => setOpen(false)}
    className="block p-2 rounded hover:bg-gray-100"
  >
    Completed
  </Link>
</nav>
        </aside>
      </div>
    </div>
  );
}
