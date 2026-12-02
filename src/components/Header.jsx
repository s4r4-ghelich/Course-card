const coursesStatus = ["All", "Active", "Completed", "Upcoming"];
function Header() {
  return (
    <div>
      <h1>My Courses (1)</h1>
      <div className="course-status">
        {coursesStatus.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
    </div>
  );
}

export default Header;
