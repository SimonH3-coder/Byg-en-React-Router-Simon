import { Link } from "react-router";

export function NotFound() {
  return (
    <>
      <section>
        <h1>404... Siden blev ikke fundet</h1>
        <p>Siden du leder efter, kunne ikke findes.</p>
        <Link to="/">Gå tilbage til forsiden</Link>
      </section>
    </>
  );
}
