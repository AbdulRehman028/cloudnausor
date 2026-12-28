import Link from "next/link";
export default function NotFound() {
  return (
    <section className="container error-page">
      <p className="eyebrow">404</p>
      <h1>Page not found.</h1>
      <p>
        This address does not lead to a CloudNausor page. Explore our
        engineering services or return to the homepage.
      </p>
      <div className="hero-actions">
        <Link className="button" href="/en">
          Back to home
        </Link>
        <Link className="button button-outline" href="/en/technology">
          Explore engineering
        </Link>
      </div>
    </section>
  );
}
