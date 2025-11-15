'use client';

import { useState } from 'react';

export default function ManageCategories({
  categories,
  onAddCategory,
  onRenameCategory,
  onDeleteCategory,
}) {
  const [newCategory, setNewCategory] = useState('');
  const [editing, setEditing] = useState(null); // category name being edited
  const [editingValue, setEditingValue] = useState('');

  const startEdit = (name) => {
    setEditing(name);
    setEditingValue(name);
  };

  const submitEdit = () => {
    if (!editing) return;
    onRenameCategory(editing, editingValue);
    setEditing(null);
    setEditingValue('');
  };

  return (
    <div className="card card-panel">
      <div className="card-header bg-white border-0 pb-0 d-flex justify-content-between align-items-center">
        <h6 className="mb-0">Manage Categories</h6>
        <span className="badge text-bg-light">{categories.length}</span>
      </div>
      <div className="card-body">
        {/* add new */}
        <div className="d-flex gap-2 mb-3">
          <input
            className="form-control form-control-sm rounded-3"
            placeholder="New category..."
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          />
          <button
            className="btn btn-sm btn-primary rounded-3"
            onClick={() => {
              onAddCategory(newCategory);
              setNewCategory('');
            }}
          >
            Add
          </button>
        </div>

        <div className="vstack gap-2">
          {categories.map((c) => (
            <div
              key={c}
              className="d-flex align-items-center justify-content-between bg-body-tertiary rounded-3 px-3 py-1"
            >
              {editing === c ? (
                <input
                  className="form-control form-control-sm me-2"
                  value={editingValue}
                  onChange={(e) => setEditingValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && submitEdit()}
                  autoFocus
                />
              ) : (
                <span>{c}</span>
              )}

              <div className="d-flex gap-1">
                {editing === c ? (
                  <button
                    className="btn btn-sm btn-success"
                    onClick={submitEdit}
                  >
                    Save
                  </button>
                ) : (
                  <button
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => startEdit(c)}
                  >
                    Rename
                  </button>
                )}

                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => onDeleteCategory(c)}
                  disabled={c === 'General'}
                  title={c === 'General' ? 'Cannot delete General' : ''}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="text-muted small mt-3 mb-0">
          Changes apply to existing transactions too.
        </p>
      </div>
    </div>
  );
}
