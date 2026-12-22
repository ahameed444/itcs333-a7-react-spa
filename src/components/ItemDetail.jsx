export default function ItemDetail({ item, onClose }) {
  if (!item) {
    return <p>Select an item to view details.</p>;
  }

  return (
    <section aria-label="Item details">
      <h2>{item.name ?? item.title ?? `Item ${item.id}`}</h2>
      <p>ID: {item.id}</p>
      {item.description && <p>{item.description}</p>}
      <pre>{JSON.stringify(item, null, 2)}</pre>
      {onClose && (
        <button type="button" onClick={onClose}>
          Back to list
        </button>
      )}
    </section>
  );
}
