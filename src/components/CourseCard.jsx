function CourseCard({ course }) {
  return (
    <div key={course.id} className="course-item">
      <div className="course-item__img">
        <img src={course.imageUrl} alt="image-1" />
      </div>
      <div className="course-item__detail">
        <CourseCardBody course={course} />
        <CourseCardFooter
          tags={course.tags}
          start={course.start}
          status={course.status}
        />
      </div>
    </div>
  );
}

function CourseCardBody({ course }) {
  return (
    <div className="course-item__body">
      <div>
        <p className="title">{course.title}</p>
        <p className="desc">{course.description}</p>
      </div>
      <span className="rate">⭐️{course.rate}</span>
    </div>
  );
}

function CourseCardFooter({ tags, start, status }) {
  const startAt = new Date(start).toLocaleString("en-US", {
    month: "short",
    year: "numeric",
    day: "numeric",
  });
  return (
    <div className="course-item__footer">
      <div className="tags">
        {tags.map((t) => (
          <span key={t.length} className="badge badge--secondary">
            {t}
          </span>
        ))}
      </div>
      <div className="caption">
        <div className="date">{startAt}</div>
        <span
          className={`badge ${
            status === "Completed"
              ? "badge--secondary"
              : status === "Active"
              ? "badge--primary"
              : "badge--danger"
          }`}
        >
          {status}
        </span>
      </div>
    </div>
  );
}
export default CourseCard;
