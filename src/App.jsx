import { useCallback, useEffect, useState } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

export default function App() {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/items');
      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }
      const data = await res.json();
      const list = Array.isArray(data) ? data : data.items ?? [];
      setItems(list);
    } catch (err) {
      setError(err.message || 'Failed to load items.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  function handleCreated(newItem) {
    setItems((prev) => [...prev, newItem]);
  }

  return (
    <div>
      <h1>Items</h1>

      <AddItemForm onCreated={handleCreated} />

      {loading && <p role="status">Loading...</p>}
      {!loading && error && <p role="alert">Error: {error}</p>}

      {!loading && !error && (
        <>
          <ItemList
            items={items}
            selectedId={selectedItem?.id}
            onSelect={setSelectedItem}
          />
          <ItemDetail
            item={selectedItem}
            onClose={() => setSelectedItem(null)}
          />
        </>
      )}
    </div>
  );
}