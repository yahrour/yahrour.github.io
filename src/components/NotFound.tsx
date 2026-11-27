import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-24">
      <h1 className="text-8xl font-bold">404</h1>
      <p className="text-secondary text-sm">This page doesn’t exist.</p>
      <Link to="/" className="text-sm underline">
        Go back home
      </Link>
    </div>
  );
}
