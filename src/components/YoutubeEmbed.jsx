import { ytEmbedUrl } from "../utils/storage";

export default function YoutubeEmbed({ items, onDelete }) {
  if (!items?.length) return <p className="muted">No videos yet.</p>;
  return (
    <div className="grid grid-2">
      {items.map((v, i) => (
        <div key={i} className="card" style={{ padding: 14 }}>
          <div className="iframe-wrap">
            <iframe
              src={ytEmbedUrl(v.url)}
              title={v.title || "video"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="row" style={{ justifyContent: "space-between", marginTop: 10 }}>
            <div style={{ fontWeight: 500 }}>{v.title || "Untitled"}</div>
            {onDelete && <button className="btn btn-danger" onClick={() => onDelete(i)}>Delete</button>}
          </div>
        </div>
      ))}
    </div>
  );
}
