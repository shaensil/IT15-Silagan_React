import './Dashboard.css';

export default function Dashboard() {
  return (
    <div className="page">
      <h1>My Progress</h1>
      <div className="stats-grid">
        <div className="stat-card"><h3>Hours Studied</h3><p>42h</p></div>
        <div className="stat-card"><h3>Courses</h3><p>5</p></div>
        <div className="stat-card"><h3>Rank</h3><p>Top 10%</p></div>
      </div>
      <section className="upcoming">
        <h3>Upcoming Exams</h3>
        <ul>
          <li>Advanced Calculus - <span>Oct 12</span></li>
          <li>Organic Chemistry - <span>Oct 15</span></li>
        </ul>
      </section>
    </div>
  );
}