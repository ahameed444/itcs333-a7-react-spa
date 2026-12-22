export default function ItemList({ items, selectedId, onSelect }) {
  if (!items.length) {
    return <p>No items yet.</p>;
  }

  return (
    <ul>
      {items.map((item) => {
        const label = item.name ?? item.title ?? `Item ${item.id}`;
        const isSelected = item.id === selectedId;
        return (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onSelect(item)}
              aria-pressed={isSelected}
            >
              {label}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
