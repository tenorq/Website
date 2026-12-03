export function DraftNotice({
  document,
}: {
  document: "privacy policy" | "terms of use";
}) {
  return (
    <aside className="draft-notice" role="note" aria-label="Draft notice">
      <p className="draft-notice-label">Draft</p>
      <p className="mt-2 text-sm leading-6">
        This {document} is a working draft for review by Satvik Sachan. It is
        not a published {document}, it is not in effect, and it should not be
        relied on.
      </p>
    </aside>
  );
}
