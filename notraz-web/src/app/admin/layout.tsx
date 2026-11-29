
"use client";

import Link from "next/link";
import { Suspense, useEffect, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { adminFetch } from "@/lib/admin";

const nav = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/inventory", label: "Inventory" },
  { href: "/admin/promotions", label: "Promotions" },
  { href: "/admin/reports", label: "Reports", ownerOnly: true },
];

function subscribeAuth(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("notraz-auth-change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("notraz-auth-change", callback);
  };
}

function getAuthSnapshot() {
  return Boolean(localStorage.getItem("notraz_token"));
}

function getServerAuthSnapshot(): null {
  return null;
}

function AdminLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const isLogin = pathname === "/admin/login";

  const authenticated = useSyncExternalStore(
    subscribeAuth,
    getAuthSnapshot,
    getServerAuthSnapshot
  );

  useEffect(() => {
    if (!isLogin && authenticated === false) {
      router.replace("/admin/login");
    }
  }, [isLogin, authenticated, router]);

  if (isLogin) return <>{children}</>;

  if (authenticated !== true) return null;

  const role = localStorage.getItem("notraz_role");

  async function logout() {
    await adminFetch<void>("/logout", {
      method: "POST",
    }).catch(() => {});

    localStorage.removeItem("notraz_token");
    localStorage.removeItem("notraz_role");

    window.dispatchEvent(new Event("notraz-auth-change"));

    router.replace("/admin/login");
  }

  return (
    <div className="min-h-screen md:flex">
      <aside className="bg-ink p-4 text-paper md:w-56">
        <p className="mb-6 font-heading font-bold tracking-[0.3em]">
          NOTRAZ
        </p>

        <nav className="flex flex-wrap gap-4 text-sm md:flex-col">
          {nav
            .filter((n) => !n.ownerOnly || role === "owner")
            .map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={
                  pathname === n.href
                    ? "font-bold"
                    : "text-paper/60"
                }
              >
                {n.label}
              </Link>
            ))}

          <button
            onClick={logout}
            className="text-left text-paper/60"
          >
            Logout
          </button>
        </nav>
      </aside>

      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-paper" />
      }
    >
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </Suspense>
  );
}
