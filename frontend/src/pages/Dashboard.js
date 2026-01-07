import "../styles/dashboard.css";
import { useEffect, useState } from "react";

function Dashboard() {
  const [courses, setCourses] = useState([]);
  const userName = localStorage.getItem("userName") || "U";
  const profileLetter = userName.charAt(0).toUpperCase();

  const fetchCourses = () => {
    fetch("http://localhost:5000/api/courses")
      .then(res => res.json())
      .then(data => setCourses(data));
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleAddCourse = async e => {
    e.preventDefault();

    const name = e.target.name.value;
    const description = e.target.description.value;
    const instructor = e.target.instructor.value;

    const res = await fetch("http://localhost:5000/api/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, description, instructor })
    });

    if (res.ok) {
      e.target.reset();
      fetchCourses();
    }
  };

  const handleDelete = async id => {
    if (!window.confirm("Delete this course?")) return;

    await fetch(`http://localhost:5000/api/course/${id}`, {
      method: "DELETE"
    });

    fetchCourses();
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="profile-circle">{profileLetter}</div>

        <h1 className="app-logo">Course<span>Hub</span></h1>

        <button
          className="logout-btn"
          onClick={() => {
            localStorage.clear();
            window.location = "/login";
          }}
        >
          Logout
        </button>
      </nav>

      {/* DASHBOARD */}
      <div className="dashboard">
        <form className="course-form" onSubmit={handleAddCourse}>
          <input name="name" placeholder="Course Name" required />
          <input name="description" placeholder="Description" required />
          <input name="instructor" placeholder="Instructor" required />
          <button type="submit">Add Course</button>
        </form>

        <div className="grid">
          {courses.map(course => (
            <div className="card" key={course.id}>
              <h3>{course.name}</h3>
              <p>{course.description}</p>
              <span>{course.instructor}</span>

              <button
                className="delete-btn"
                onClick={() => handleDelete(course.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Dashboard;
