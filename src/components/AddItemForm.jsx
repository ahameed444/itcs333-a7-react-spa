import { useState } from 'react';

export default function AddItemForm({ onCreated }) {
  const [name, setName] = useState('');
  const [validationError, setValidationError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();

    if (!trimmed) {
      setValidationError('Name is required.');
      return;
    }

    setValidationError('');
    setSubmitError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: trimmed }),
      });

      if (!res.ok) {
        throw new Error(`Failed to add item (${res.status})`);
      }

      const created = await res.json();
      setName('');
      if (onCreated) {
        onCreated(created);
      }
    } catch (err) {
      setSubmitError(err.message || 'Could not create item.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="item-name">Name</label>
      <input
        id="item-name"
        name="name"
        type="text"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          if (validationError) setValidationError('');
        }}
        placeholder="New item name"
      />
      <button type="submit" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add Item'}
      </button>
      {validationError && <p role="alert">{validationError}</p>}
      {submitError && <p role="alert">{submitError}</p>}
    </form>
  );
}