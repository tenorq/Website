import Link from "next/link";

export function BackHome() {
  return (
    <p className="mb-8">
      <Link href="/" className="text-sm font-semibold text-blue-400">
        <span aria-hidden="true">← </span>Back to home
      </Link>
    </p>
  );
}
