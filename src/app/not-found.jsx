import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-5 text-center">
      <p className="font-display text-7xl tracking-tightest text-ink/10">404</p>
      <h1 className="mt-2 font-display text-2xl tracking-tightest text-ink">PAGE NOT FOUND</h1>
      <p className="mt-2 text-sm text-ink/50">
        Looks like this pair walked off the shelf. Let&apos;s get you back on track.
      </p>
      <Link href="/" className="tag-label mt-6 rounded-full bg-ink px-6 py-3 text-[11px] text-bone">
        BACK HOME
      </Link>
    </div>
  );
}
