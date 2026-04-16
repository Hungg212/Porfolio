import { profile } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-foreground/10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-4 py-8 text-sm text-foreground/60 sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {profile.name}. Built with Next.js + Tailwind.</p>
        <p className="flex items-center gap-3">
          <span className="text-foreground/40">{profile.email}</span>
        </p>
      </div>
    </footer>
  );
}

