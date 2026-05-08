import { Link } from "react-router-dom";

export default function SubjectCard({ subject }) {
  return (
    <Link to={`/subject/${subject.id}`} className="card subject-card">
      <span className="subject-id">{subject.id}</span>
      <div className="subject-name">{subject.name}</div>
      <div className="muted" style={{ marginTop: 8, fontSize: 13 }}>
        PYQs · Notes · Videos · Topics
      </div>
    </Link>
  );
}
