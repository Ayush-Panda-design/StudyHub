import { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import PdfViewer from "../components/PdfViewer.jsx";
import YoutubeEmbed from "../components/YoutubeEmbed.jsx";
import TopicManager from "../components/TopicManager.jsx";
import { SUBJECTS, getSubject, updateSubject, fileToBase64 } from "../utils/storage.js";

export default function AdminDashboard() {
  const [subjectId, setSubjectId] = useState(SUBJECTS[0].id);
  const [data, setData] = useState(getSubject(subjectId));
  const [tab, setTab] = useState("pyq");
  const [ytUrl, setYtUrl] = useState("");
  const [ytTitle, setYtTitle] = useState("");
  const [msg, setMsg] = useState("");

  const reload = (id = subjectId) => setData(getSubject(id));

  const onSubjectChange = (id) => {
    setSubjectId(id);
    setData(getSubject(id));
  };

  const onUpload = async (e, key) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setMsg("Uploading…");
    const items = [...(data[key] || [])];
    for (const f of files) {
      if (f.type !== "application/pdf") continue;
      const base64 = await fileToBase64(f);
      items.push({ name: f.name, data: base64, size: f.size });
    }
    updateSubject(subjectId, { [key]: items });
    reload();
    setMsg("Saved.");
    e.target.value = "";
    setTimeout(() => setMsg(""), 1500);
  };

  const onDeletePdf = (key, i) => {
    const items = data[key].filter((_, idx) => idx !== i);
    updateSubject(subjectId, { [key]: items });
    reload();
  };

  const addYt = () => {
    if (!ytUrl.trim()) return;
    const items = [...(data.youtube || []), { url: ytUrl.trim(), title: ytTitle.trim() }];
    updateSubject(subjectId, { youtube: items });
    setYtUrl(""); setYtTitle("");
    reload();
  };
  const delYt = (i) => {
    const items = data.youtube.filter((_, idx) => idx !== i);
    updateSubject(subjectId, { youtube: items });
    reload();
  };

  const onTopicsChange = (topics) => {
    updateSubject(subjectId, { topics });
    reload();
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="hero" style={{ padding: "24px 0" }}>
          <span className="pill">Admin Control Panel</span>
          <h1 className="h1">Manage Study Content</h1>
          <p className="muted">Upload PDFs, add YouTube lectures, and curate topics — all in one place.</p>
        </div>

        <div className="card" style={{ marginBottom: 24 }}>
          <label className="label">Subject</label>
          <select className="select" value={subjectId} onChange={(e) => onSubjectChange(e.target.value)}>
            {SUBJECTS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          {msg && <div className="success-text">{msg}</div>}
        </div>

        <div className="tabs">
          <div className={`tab ${tab === "pyq" ? "active" : ""}`} onClick={() => setTab("pyq")}>📄 PYQs</div>
          <div className={`tab ${tab === "notes" ? "active" : ""}`} onClick={() => setTab("notes")}>📘 Notes</div>
          <div className={`tab ${tab === "youtube" ? "active" : ""}`} onClick={() => setTab("youtube")}>🎥 Videos</div>
          <div className={`tab ${tab === "topics" ? "active" : ""}`} onClick={() => setTab("topics")}>🧠 Topics</div>
        </div>

        {(tab === "pyq" || tab === "notes") && (
          <div className="card" style={{ marginBottom: 16 }}>
            <label className="label">Upload {tab === "pyq" ? "PYQ" : "Notes"} PDF(s)</label>
            <input className="input" type="file" accept="application/pdf" multiple
              onChange={(e) => onUpload(e, tab)} />
            <p className="muted" style={{ fontSize: 12, marginTop: 8 }}>
              Stored locally as base64. Large files may exceed browser localStorage limits.
            </p>
          </div>
        )}
        {tab === "pyq" && <PdfViewer items={data.pyq} onDelete={(i) => onDeletePdf("pyq", i)} />}
        {tab === "notes" && <PdfViewer items={data.notes} onDelete={(i) => onDeletePdf("notes", i)} />}

        {tab === "youtube" && (
          <>
            <div className="card" style={{ marginBottom: 16 }}>
              <label className="label">YouTube URL</label>
              <input className="input" placeholder="https://youtube.com/watch?v=…"
                value={ytUrl} onChange={(e) => setYtUrl(e.target.value)} />
              <div style={{ height: 10 }} />
              <label className="label">Title (optional)</label>
              <input className="input" value={ytTitle} onChange={(e) => setYtTitle(e.target.value)} />
              <div style={{ height: 12 }} />
              <button className="btn btn-primary" onClick={addYt}>Add Video</button>
            </div>
            <YoutubeEmbed items={data.youtube} onDelete={delYt} />
          </>
        )}

        {tab === "topics" && (
          <TopicManager topics={data.topics} onChange={onTopicsChange} />
        )}
      </div>
    </>
  );
}
