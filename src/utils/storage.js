export const SUBJECTS = [
  { id: "COA", name: "Computer Organization and Architecture" },
  { id: "DAA", name: "Design and Analysis of Algorithms" },
  { id: "AI", name: "Artificial Intelligence" },
  { id: "PYTHON", name: "Programming in Python" },
  { id: "OB", name: "Organizational Behaviour" },
  { id: "DM", name: "Discrete Mathematics" },
];

const KEY = "studyData";

function emptySubject() {
  return { pyq: [], notes: [], youtube: [], topics: [] };
}

export function loadData() {
  try {
    const raw = localStorage.getItem(KEY);
    const data = raw ? JSON.parse(raw) : { subjects: {} };
    SUBJECTS.forEach((s) => {
      if (!data.subjects[s.id]) data.subjects[s.id] = emptySubject();
    });
    return data;
  } catch {
    const fresh = { subjects: {} };
    SUBJECTS.forEach((s) => (fresh.subjects[s.id] = emptySubject()));
    return fresh;
  }
}

export function saveData(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function getSubject(id) {
  return loadData().subjects[id] || emptySubject();
}

export function updateSubject(id, partial) {
  const data = loadData();
  data.subjects[id] = { ...data.subjects[id], ...partial };
  saveData(data);
}

export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function ytEmbedUrl(url) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) {
      return `https://www.youtube.com/embed/${u.pathname.slice(1)}`;
    }
    const v = u.searchParams.get("v");
    if (v) return `https://www.youtube.com/embed/${v}`;
    return url;
  } catch {
    return url;
  }
}
