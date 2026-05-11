"use client";

import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  BookOpenIcon,
  LayoutDashboardIcon,
  LibraryIcon,
  PlusCircleIcon,
  SparklesIcon,
  UserCircleIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConnectionError } from "@/components/ConnectionError";
import { cn } from "@/lib/utils";

const navigationItems = [
  {
    label: "Dashboard",
    description: "Project overview",
    href: "/dashboard",
    icon: LayoutDashboardIcon,
  },
  {
    label: "Create",
    description: "Start a new deck",
    href: "/create",
    icon: PlusCircleIcon,
  },
  {
    label: "Workspace",
    description: "Review active decks",
    href: "/workspace",
    icon: SparklesIcon,
  },
  {
    label: "Library",
    description: "Saved decks and styles",
    href: "/library",
    icon: LibraryIcon,
  },
];

function AppShellNavLink({
  description,
  href,
  icon: Icon,
  label,
}: (typeof navigationItems)[number]) {
  return (
    <NavLink
      to={href}
      className={({ isActive }) =>
        cn(
          "group flex items-center gap-3 rounded-[4px] border px-4 py-3 text-[#F3F0EA] transition-all duration-200 ease-out",
          isActive
            ? "border-[#4B3F72] bg-[#4B3F72] shadow-[0_0_24px_rgba(75,63,114,0.38)]"
            : "border-transparent bg-transparent hover:border-[#6D597A]/70 hover:bg-[#6D597A]/15 hover:shadow-[0_0_20px_rgba(109,89,122,0.22)]",
        )
      }
    >
      <Icon aria-hidden="true" className="size-4 shrink-0 text-[#D4A373]" />
      <span className="flex min-w-0 flex-col">
        <span className="truncate font-[var(--font-heading)] text-lg leading-5 tracking-[-0.02em]">
          {label}
        </span>
        <span className="truncate font-[var(--font-body)] text-xs leading-4 text-[#8E8A97]">
          {description}
        </span>
      </span>
    </NavLink>
  );
}

export function AppShell() {
  const location = useLocation();
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    setIsOnline(window.navigator.onLine);

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#121113] text-[#F3F0EA]">
      <a className="dd-skip-link" href="#main-content">
        Skip to main content
      </a>
      <a className="dd-skip-link left-44" href="#primary-navigation">
        Skip to primary navigation
      </a>
      <div className="flex min-h-screen gap-6 p-4 md:p-6">
        <aside className="sticky top-6 hidden h-[calc(100vh-48px)] w-72 shrink-0 flex-col rounded-[24px] border border-[#2A2830] bg-[#1B1A1F] p-4 shadow-[0_24px_80px_rgba(0,0,0,0.45)] md:flex">
          <div className="flex items-center gap-3 border-b border-[#2A2830] px-2 pb-5">
            <div className="flex size-10 items-center justify-center rounded-[4px] bg-[#4B3F72] shadow-[0_0_24px_rgba(75,63,114,0.4)]">
              <BookOpenIcon aria-hidden="true" className="size-5 text-[#F3F0EA]" />
            </div>
            <div>
              <p className="font-[var(--font-heading)] text-2xl leading-6 tracking-[-0.02em]">
                Deck Designer
              </p>
              <p className="font-[var(--font-body)] text-xs text-[#8E8A97]">
                Style-driven deck studio
              </p>
            </div>
          </div>

          <nav
            id="primary-navigation"
            aria-label="Primary"
            className="mt-5 flex flex-1 flex-col gap-2"
          >
            {navigationItems.map((item) => (
              <AppShellNavLink key={item.href} {...item} />
            ))}
          </nav>

          <div className="rounded-[16px] border border-[#2A2830] bg-[#121113]/60 p-4">
            <p className="font-[var(--font-heading)] text-lg leading-5 tracking-[-0.02em]">
              Current phase
            </p>
            <p className="mt-1 font-[var(--font-body)] text-xs leading-5 text-[#8E8A97]">
              MVP pipeline setup: brief, Style Bible, concepts, generation, export.
            </p>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-4 z-20 flex min-h-16 items-center justify-between rounded-[24px] border border-[#2A2830] bg-[#1B1A1F]/92 px-4 shadow-[0_12px_48px_rgba(0,0,0,0.32)] backdrop-blur-md md:top-6 md:px-6">
            <div className="min-w-0">
              <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.14em] text-[#8E8A97]">
                Deck Designer
              </p>
              <h1 className="truncate font-[var(--font-heading)] text-2xl leading-7 tracking-[-0.02em] text-[#F3F0EA] md:text-3xl">
                Creative Workspace
              </h1>
            </div>

            <Button variant="ghost" className="gap-2 border-[#2A2830] bg-[#121113]/50">
              <UserCircleIcon data-icon="inline-start" />
              <span className="hidden font-[var(--font-body)] sm:inline">User menu</span>
            </Button>
          </header>

          <main
            id="main-content"
            key={location.pathname}
            tabIndex={-1}
            className="flex-1 animate-in fade-in-0 slide-in-from-bottom-2 duration-200"
          >
            <div className="mx-auto w-full max-w-6xl px-1 py-6 md:px-2 md:py-8">
              {!isOnline && (
                <ConnectionError
                  className="mb-6"
                  onRetry={() => setIsOnline(window.navigator.onLine)}
                />
              )}
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
