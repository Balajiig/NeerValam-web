/** Shown on the live site in place of a form that could not save anything. */
export default function OpensSoon({ title, text }: { title: string; text: string }) {
  return (
    <section className="band soon">
      <div className="in slim">
        <h1>{title}</h1>
        <p className="lead">{text}</p>
        <a className="btn" href="/#mission">
          Read about our work
        </a>
      </div>
    </section>
  );
}
