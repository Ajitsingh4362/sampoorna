import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 lg:py-32">
      <h1 className="h1">This page is out of sight</h1>
      <p className="mt-4 text-lg text-ink-soft">The link may be old or mistyped.</p>
      <Link href="/" className="btn btn-blue mt-8">Go to the home page</Link>
    </div>
  );
}
