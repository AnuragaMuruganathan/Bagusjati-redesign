import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>This path returns to the forest.</h1>
      <p>The page you requested is not part of this retreat.</p>
      <Link className="button button-light" href="/" prefetch={false}>Return to Bagus Jati</Link>
    </main>
  );
}
