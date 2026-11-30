
import { useState } from "react";

import {
  GraduationCap,
  BookOpen,
  Clock,
  CheckCircle2,
  PlayCircle,
  Award,
  Search
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

const initialCourses = [
  {
    id: 1,
    title: "Introduction to Entrepreneurship",
    category: "Business Basics",
    description: "Learn the fundamentals of starting and managing your business.",
    duration: "30 minutes",
    lessons: 5,
    progress: 0
  },
  {
    id: 2,
    title: "Effective Sales Techniques",
    category: "Sales Skills",
    description: "Learn how to approach customers and improve your sales.",
    duration: "45 minutes",
    lessons: 6,
    progress: 0
  },
  {
    id: 3,
    title: "Digital Payments and Banking",
    category: "Financial Literacy",
    description: "Understand digital payments, UPI and safe banking practices.",
    duration: "35 minutes",
    lessons: 5,
    progress: 0
  },
  {
    id: 4,
    title: "Customer Communication",
    category: "Communication",
    description: "Build customer relationships and communicate confidently.",
    duration: "25 minutes",
    lessons: 4,
    progress: 0
  },
  {
    id: 5,
    title: "Product Knowledge",
    category: "Product Training",
    description: "Understand product features and explain them to customers.",
    duration: "40 minutes",
    lessons: 5,
    progress: 0
  },
  {
    id: 6,
    title: "Managing Business Earnings",
    category: "Financial Literacy",
    description: "Learn to track earnings, expenses and business savings.",
    duration: "30 minutes",
    lessons: 4,
    progress: 0
  }
];

function Training({ user, onLogout, onNavigate }) {
  const [courses, setCourses] = useState(initialCourses);
  const [search, setSearch] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(null);

  function startCourse(course) {
    setSelectedCourse(course);
  }

  function completeCourse(id) {
    setCourses(
      courses.map((course) =>
        course.id === id
          ? { ...course, progress: 100 }
          : course
      )
    );

    setSelectedCourse(null);
  }

  const completedCourses = courses.filter(
    (course) => course.progress === 100
  ).length;

  const overallProgress = Math.round(
    courses.reduce((total, course) => total + course.progress, 0) /
    courses.length
  );

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase()) ||
    course.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-layout">
      <Sidebar
        user={user}
        activePage="Training"
        setActivePage={onNavigate}
        onLogout={onLogout}
      />

      <main className="dashboard-main">
        <Topbar user={user} title="Training" />

        <div className="dashboard-content">

          <div>
            <h1 className="page-heading">Learning & Training</h1>

            <p className="page-subtitle">
              Improve your business skills with guided learning modules.
            </p>
          </div>

          {/* Training summary */}
          <div
            className="dashboard-grid"
            style={{ marginTop: 25 }}
          >
            <div className="card" style={{ padding: 20 }}>
              <BookOpen color="#176B45" size={23} />

              <h2 style={{ fontSize: 25, marginTop: 12 }}>
                {courses.length}
              </h2>

              <p className="page-subtitle">Available courses</p>
            </div>

            <div className="card" style={{ padding: 20 }}>
              <CheckCircle2 color="#239B69" size={23} />

              <h2 style={{ fontSize: 25, marginTop: 12 }}>
                {completedCourses}
              </h2>

              <p className="page-subtitle">Completed courses</p>
            </div>

            <div className="card" style={{ padding: 20 }}>
              <GraduationCap color="#6878C7" size={23} />

              <h2 style={{ fontSize: 25, marginTop: 12 }}>
                {overallProgress}%
              </h2>

              <p className="page-subtitle">Overall progress</p>
            </div>

            <div className="card" style={{ padding: 20 }}>
              <Award color="#C78B32" size={23} />

              <h2 style={{ fontSize: 25, marginTop: 12 }}>
                {completedCourses}
              </h2>

              <p className="page-subtitle">Certificates earned</p>
            </div>
          </div>

          {/* Search courses */}
          <div style={{ marginTop: 30, maxWidth: 450 }}>
            <div style={{ position: "relative" }}>
              <Search
                size={18}
                color="#77847C"
                style={{
                  position: "absolute",
                  left: 14,
                  top: 14
                }}
              />

              <input
                className="form-input"
                style={{ paddingLeft: 42 }}
                placeholder="Search training courses..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
          </div>

          {/* Course list */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 28,
              marginBottom: 18
            }}
          >
            <h2 className="section-title">Available Training Modules</h2>

            <span className="badge badge-success">
              {completedCourses} of {courses.length} completed
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 20
            }}
          >
            {filteredCourses.map((course) => (
              <div
                className="section-card"
                key={course.id}
                style={{ display: "flex", flexDirection: "column" }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}
                >
                  <div
                    style={{
                      background: "#E9F5EE",
                      padding: 12,
                      borderRadius: 12
                    }}
                  >
                    <GraduationCap color="#176B45" size={24} />
                  </div>

                  {course.progress === 100 ? (
                    <span className="badge badge-success">
                      Completed
                    </span>
                  ) : (
                    <span className="badge badge-warning">
                      {course.progress === 0 ? "Not started" : "In progress"}
                    </span>
                  )}
                </div>

                <p
                  style={{
                    color: "#176B45",
                    fontSize: 11,
                    fontWeight: 700,
                    marginTop: 18
                  }}
                >
                  {course.category}
                </p>

                <h3
                  style={{
                    fontSize: 16,
                    fontWeight: 800,
                    marginTop: 7,
                    lineHeight: 1.5
                  }}
                >
                  {course.title}
                </h3>

                <p
                  style={{
                    fontSize: 12,
                    color: "#77847C",
                    lineHeight: 1.7,
                    marginTop: 8,
                    flex: 1
                  }}
                >
                  {course.description}
                </p>

                <div
                  style={{
                    display: "flex",
                    gap: 16,
                    marginTop: 18,
                    fontSize: 11,
                    color: "#77847C"
                  }}
                >
                  <span>
                    <Clock size={13} style={{ verticalAlign: "middle" }} />{" "}
                    {course.duration}
                  </span>

                  <span>
                    <BookOpen size={13} style={{ verticalAlign: "middle" }} />{" "}
                    {course.lessons} lessons
                  </span>
                </div>

                {/* Progress bar */}
                <div style={{ marginTop: 18 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 11,
                      marginBottom: 7
                    }}
                  >
                    <span style={{ color: "#77847C" }}>Progress</span>
                    <strong>{course.progress}%</strong>
                  </div>

                  <div
                    style={{
                      height: 7,
                      background: "#E9EFEB",
                      borderRadius: 10,
                      overflow: "hidden"
                    }}
                  >
                    <div
                      style={{
                        width: `${course.progress}%`,
                        height: "100%",
                        background: "#239B69",
                        borderRadius: 10
                      }}
                    />
                  </div>
                </div>

                <button
                  className={
                    course.progress === 100
                      ? "btn btn-outline"
                      : "btn btn-primary"
                  }
                  style={{ marginTop: 18, width: "100%" }}
                  onClick={() => startCourse(course)}
                >
                  <PlayCircle size={16} />

                  {course.progress === 100
                    ? "Review Course"
                    : "Start Learning"}
                </button>
              </div>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <p style={{ padding: 25, color: "#77847C" }}>
              No courses found. Try another search.
            </p>
          )}

          {/* Course details popup */}
          {selectedCourse && (
            <div
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 20,
                zIndex: 1000
              }}
            >
              <div
                className="section-card"
                style={{
                  width: "100%",
                  maxWidth: 440,
                  background: "white"
                }}
              >
                <GraduationCap size={35} color="#176B45" />

                <h2 style={{ marginTop: 15, fontSize: 20 }}>
                  {selectedCourse.title}
                </h2>

                <p className="section-description">
                  {selectedCourse.description}
                </p>

                <div
                  style={{
                    background: "#F4F7F5",
                    padding: 15,
                    borderRadius: 10,
                    marginTop: 18
                  }}
                >
                  <p style={{ fontSize: 13, fontWeight: 700 }}>
                    Training module overview
                  </p>

                  <p className="section-description">
                    This demo module contains {selectedCourse.lessons} lessons
                    and takes approximately {selectedCourse.duration}.
                  </p>

                  <p className="section-description" style={{ marginTop: 8 }}>
                    In the integrated version, lessons and learning materials
                    will be provided by the backend.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    marginTop: 20
                  }}
                >
                  <button
                    className="btn btn-primary"
                    style={{ flex: 1 }}
                    onClick={() => completeCourse(selectedCourse.id)}
                  >
                    Mark as Completed
                  </button>

                  <button
                    className="btn btn-outline"
                    onClick={() => setSelectedCourse(null)}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

export default Training;
