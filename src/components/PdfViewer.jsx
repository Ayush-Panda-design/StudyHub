export default function PdfViewer({ items, onDelete }) {
  if (!items?.length) return <p className="muted">No PDFs yet.</p>;
  return (
    <div>
      {items.map((p, i) => (
        <div className="list-item" key={i}>
          <div>
            <div style={{ fontWeight: 500 }}>{p.name}</div>
            <div className="muted" style={{ fontSize: 12 }}>PDF</div>
          </div>
          <div className="row">
            <a className="btn" href={p.data} target="_blank" rel="noreferrer">View</a>
            <a className="btn" href={p.data} download={p.name}>Download</a>
            {onDelete && <button className="btn btn-danger" onClick={() => onDelete(i)}>Delete</button>}
          </div>
        </div>
      ))}
    </div>
  );
}
