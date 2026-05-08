import { useState } from "react";

export default function TopicManager({ topics, onChange, readOnly }) {
  const [text, setText] = useState("");
  const [editIdx, setEditIdx] = useState(-1);
  const [editText, setEditText] = useState("");

  const add = () => {
    if (!text.trim()) return;
    onChange([...(topics || []), text.trim()]);
    setText("");
  };
  const del = (i) => onChange(topics.filter((_, idx) => idx !== i));
  const saveEdit = () => {
    const next = [...topics];
    next[editIdx] = editText.trim() || next[editIdx];
    onChange(next);
    setEditIdx(-1);
    setEditText("");
  };

  if (readOnly) {
    if (!topics?.length) return <p className="muted">No topics yet.</p>;
    return (
      <div>
        {topics.map((t, i) => (
          <div className="list-item" key={i}>
            <div>{i + 1}. {t}</div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="row" style={{ marginBottom: 12 }}>
        <input
          className="input"
          style={{ flex: 1, minWidth: 220 }}
          placeholder="Add a topic…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
        />
        <button className="btn btn-primary" onClick={add}>Add</button>
      </div>
      {topics?.map((t, i) => (
        <div className="list-item" key={i}>
          {editIdx === i ? (
            <input
              className="input"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              style={{ flex: 1, marginRight: 10 }}
            />
          ) : (
            <div>{i + 1}. {t}</div>
          )}
          <div className="row">
            {editIdx === i ? (
              <>
                <button className="btn btn-primary" onClick={saveEdit}>Save</button>
                <button className="btn" onClick={() => setEditIdx(-1)}>Cancel</button>
              </>
            ) : (
              <>
                <button className="btn" onClick={() => { setEditIdx(i); setEditText(t); }}>Edit</button>
                <button className="btn btn-danger" onClick={() => del(i)}>Delete</button>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
