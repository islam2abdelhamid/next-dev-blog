import Link from "next/link";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="text-lg font-semibold text-slate-900">
            dev.to Blog
          </Link>

          <div className="flex items-center gap-6 text-sm font-medium text-slate-700">
            <Link href="/posts" className="transition-colors hover:text-slate-900">
              Posts
            </Link>
            <Link
              href="/bookmarks"
              className="transition-colors hover:text-slate-900"
            >
              Bookmarks
            </Link>
            <Link href="/profile" className="transition-colors hover:text-slate-900">
              Profile
            </Link>
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
