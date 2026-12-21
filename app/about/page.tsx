export default function About() {
  return (
    <>
      <h1>About the museum</h1>
      <p className="lead">Students learn a lot from working code, and even more from code that failed. This museum turns six real incidents into short puzzles.</p>
      <p>Developers can read the collection as JSON at <a href="/api/exhibits">/api/exhibits</a>, or filter it with <a href="/api/exhibits?type=numbers">?type=numbers</a>.</p>
    </>
  );
}
