import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-24 text-center">
      <h1 className="text-5xl font-bold">404</h1>

      <p className="mt-4 text-gray-500">
        Product not found.
      </p>

      <Link
        href="/"
        className="mt-8 inline-block rounded bg-black px-6 py-3 text-white"
      >
        Back Home
      </Link>
    </div>
  );
}