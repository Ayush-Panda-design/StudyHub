import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import PdfViewer from "../components/PdfViewer.jsx";
import YoutubeEmbed from "../components/YoutubeEmbed.jsx";
import TopicManager from "../components/TopicManager.jsx";
import { SUBJECTS, getSubject } from "../utils/storage.js";

export default function SubjectPage() {
  const { id } = useParams();
  const subject = useMemo(() => SUBJECTS.find((s) => s.id === id), [id]);
  const data = useMemo(() => getSubject(id), [id]);
  const [tab, setTab] = useState("pyq");

  if (!subject) {
    return (
      <>
        <Navbar />
        <div className="container">
          <h2 className="h2">Subject not found</h2>
          <Link to="/dashboard" className="btn">← Back</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container">
        <Link to="/dashboard" className="muted" style={{ fontSize: 13 }}>← All subjects</Link>
        <div style={{ marginTop: 8 }}>
          <span className="subject-id">{subject.id}</span>
          <h1 className="h1" style={{ marginTop: 10 }}>{subject.name}</h1>
        </div>

        <div className="tabs" style={{ marginTop: 24 }}>
          <div className={`tab ${tab === "pyq" ? "active" : ""}`} onClick={() => setTab("pyq")}>📄 PYQs</div>
          <div className={`tab ${tab === "notes" ? "active" : ""}`} onClick={() => setTab("notes")}>📘 Notes</div>
          <div className={`tab ${tab === "youtube" ? "active" : ""}`} onClick={() => setTab("youtube")}>🎥 Videos</div>
          <div className={`tab ${tab === "topics" ? "active" : ""}`} onClick={() => setTab("topics")}>🧠 Topics</div>
        </div>

        {tab === "pyq" && <PdfViewer items={data.pyq} />}
        {tab === "notes" && <PdfViewer items={data.notes} />}
        {tab === "youtube" && <YoutubeEmbed items={data.youtube} />}
        {tab === "topics" && <TopicManager topics={data.topics} readOnly onChange={() => {}} />}
      </div>
    </>
  );
}
