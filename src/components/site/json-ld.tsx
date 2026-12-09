/**
 * Emits schema.org structured data. The one sanctioned use of
 * dangerouslySetInnerHTML outside sanitised CMS rich text (SECURITY_PLAN §3.4):
 * the data is a typed server-side object, and every "<" is escaped so the
 * output cannot close the <script> element.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify(data).replace(/</g, "\u003c");
  // eslint-disable-next-line react/no-danger -- JSON-LD exception, SECURITY_PLAN §3.4
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
