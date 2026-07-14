/**
 * Empty full-height section shell. Content is intentionally blank —
 * fill in your own markup inside each section.
 */
export default function Section({ id, children }) {
  return (
    <section id={id} className="page-section" aria-label={id}>
      {children}
    </section>
  );
}
