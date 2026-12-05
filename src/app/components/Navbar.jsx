"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaHandsHelping } from "react-icons/fa";
import { FiLogOut, FiMenu } from "react-icons/fi";
import { authClient } from "@/lib/auth-client";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  // ড্রপডাউনে ক্লিকের পর মেনু বন্ধ করে
  const closeMenu = () => document.activeElement?.blur();

  const handleLogout = async () => {
    closeMenu();
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("You have been logged out");
          router.push("/");
          router.refresh();
        },
      },
    });
  };

  const linkClass = (href) => (pathname === href ? "active font-semibold" : "");

  const navLinks = (
    <>
      <li>
        <Link href="/" className={linkClass("/")} onClick={closeMenu}>
          Home
        </Link>
      </li>
      <li>
        <Link href="/events" className={linkClass("/events")} onClick={closeMenu}>
          Upcoming Events
        </Link>
      </li>
    </>
  );

  return (
    <header className="sticky top-0 z-50 bg-base-100/90 shadow-sm backdrop-blur">
      <div className="navbar mx-auto max-w-7xl px-4">
        {/* লোগো ও মোবাইল মেনু */}
        <div className="navbar-start">
          <div className="dropdown lg:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
              <FiMenu size={22} />
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content z-50 mt-3 w-52 rounded-box bg-base-100 p-2 shadow"
            >
              {navLinks}
            </ul>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 text-2xl font-extrabold text-primary"
          >
            <FaHandsHelping />
            <span>
              Soho<span className="text-secondary">jog</span>
            </span>
          </Link>
        </div>

        {/* ডেস্কটপ লিংক */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-1 px-1">{navLinks}</ul>
        </div>

        {/* ডানদিক: থিম, লগইন/প্রোফাইল */}
        <div className="navbar-end gap-2">
          <ThemeToggle />

          {isPending ? (
            <div className="skeleton h-10 w-10 shrink-0 rounded-full"></div>
          ) : user ? (
            <>
              <div className="dropdown dropdown-end">
                <div className="tooltip tooltip-bottom" data-tip={user.name}>
                  <div
                    tabIndex={0}
                    role="button"
                    className="btn btn-ghost btn-circle avatar"
                  >
                    {user.image ? (
                      <div className="w-10 rounded-full ring-2 ring-primary ring-offset-2 ring-offset-base-100">
                        <img
                          src={user.image}
                          alt={user.name}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ) : (
                      <div className="flex w-10 items-center justify-center rounded-full bg-primary font-bold text-primary-content">
                        {user.name?.[0]?.toUpperCase() || "U"}
                      </div>
                    )}
                  </div>
                </div>
                <ul
                  tabIndex={0}
                  className="menu dropdown-content z-50 mt-3 w-56 rounded-box bg-base-100 p-2 shadow-lg"
                >
                  <li className="menu-title normal-case">
                     <span className="block truncate font-semibold text-base-content">
                               {user.name}
                                 </span>
                                 <span className="block truncate text-xs font-normal">
                               {user.email}
                                   </span>
                  </li>
                  <li>
                    <Link href="/create-event" onClick={closeMenu}>
                      Create Event
                    </Link>
                  </li>
                  <li>
                    <Link href="/manage-events" onClick={closeMenu}>
                      Manage Events
                    </Link>
                  </li>
                  <li>
                    <Link href="/joined-events" onClick={closeMenu}>
                      Joined Events
                    </Link>
                  </li>
                  <li>
                    <Link href="/profile" onClick={closeMenu}>
                      My Profile
                    </Link>
                  </li>
                  <li className="sm:hidden">
                    <button onClick={handleLogout}>Logout</button>
                  </li>
                </ul>
              </div>
              <button
                onClick={handleLogout}
                className="btn btn-outline btn-primary btn-sm hidden sm:inline-flex"
              >
                <FiLogOut /> Logout
              </button>
            </>
          ) : (
            <Link href="/login" className="btn btn-primary btn-sm">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;