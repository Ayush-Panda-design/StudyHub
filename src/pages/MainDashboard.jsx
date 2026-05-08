import Navbar from "../components/Navbar.jsx";
import SubjectCard from "../components/SubjectCard.jsx";
import { SUBJECTS } from "../utils/storage.js";

export default function MainDashboard() {
  return (
    <>
      <Navbar />
      <div className="container">
        <div className="hero">
          <span className="pill">Learning Platform</span>
          <h1>Everything you need, in one place.</h1>
          <p>
            Browse previous-year questions, curated notes, hand-picked YouTube
            lectures and topic checklists across all your core subjects.
          </p>
        </div>

        <div className="grid grid-3">
          <div className="card">
            <h3 className="h2" style={{ fontSize: 18 }}>📄 PYQs & Notes</h3>
            <p className="muted">Quickly view or download study PDFs by subject.</p>
          </div>
          <div className="card">
            <h3 className="h2" style={{ fontSize: 18 }}>🎥 Curated Videos</h3>
            <p className="muted">Watch best-of YouTube lectures, embedded in-app.</p>
          </div>
          <div className="card">
            <h3 className="h2" style={{ fontSize: 18 }}>🧠 Topic Tracker</h3>
            <p className="muted">A clear topic list per subject so you never miss a thing.</p>
          </div>
        </div>

        <h2 className="h2" style={{ marginTop: 40, marginBottom: 16 }}>Your Subjects</h2>
        <div className="grid grid-3">
          {SUBJECTS.map((s) => <SubjectCard key={s.id} subject={s} />)}
        </div>
      </div>
    </>
  );
}
