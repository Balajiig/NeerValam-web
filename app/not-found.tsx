import Shell from "@/components/Shell";

export default function NotFound() {
  return (
    <Shell>
      <h1>We could not find that page</h1>
      <p className="lead">If you opened a card or receipt link, check that you copied the whole address.</p>
      <p><a href="/">Go to the website</a></p>
    </Shell>
  );
}
