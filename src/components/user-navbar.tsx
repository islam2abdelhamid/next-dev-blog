import Link from "next/link";

import { Button } from "@/components/ui/button";

export function UserNavbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4 sm:px-6">
        <Button asChild variant="ghost" className="text-lg font-semibold text-slate-900">
          <Link href="/">dev.to Blog</Link>
        </Button>

        <div className="flex items-center gap-6 text-sm font-medium text-slate-700">
          <Button asChild variant="ghost" size="sm">
            <Link href="/posts">Posts</Link>
          </Button>
          <Button asChild variant="ghost" size="sm">
            <Link href="/bookmarks">Bookmarks</Link>
          </Button>
          <Button asChild variant="ghost" size="sm">
            <Link href="/profile">Profile</Link>
          </Button>
        </div>
      </nav>
    </header>
  );
}
