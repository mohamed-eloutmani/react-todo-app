import { useState } from 'react';

interface TodoFormProps {
  onAdd: (title: string) => void;
}

function TodoForm({ onAdd }: TodoFormProps) {
  const [title, setTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) return;

    onAdd(title.trim());
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8 }}>
      <input
        type="text"
        placeholder="Add a new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          flex: 1,
          padding: 8,
          borderRadius: 4,
          border: '1px solid #ccc',
        }}
      />
      <button
        type="submit"
        style={{
          padding: '8px 12px',
          borderRadius: 4,
          border: 'none',
          cursor: 'pointer',
        }}
      >
        Add
      </button>
    </form>
  );

}

export default TodoForm;
