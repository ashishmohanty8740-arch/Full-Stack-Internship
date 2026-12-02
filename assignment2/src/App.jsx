import { useState } from "react";
import Form from "./components/Form";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import "./App.css";

function App() {

  const [search, setSearch] = useState("");
  const [enrolled, setEnrolled] = useState([]);

  const navLinks = [
    { name: "Home", url: "#home" },
    { name: "Courses", url: "#courses" },
    { name: "Contact", url: "#contact" }
  ];

  const courses = [
    {
      id: 1,
      title: "HTML & CSS",
      description: "Learn to build beautiful and responsive websites.",
      duration: "4 Weeks",
      icon: "🌐"
    },
    {
      id: 2,
      title: "JavaScript",
      description: "Master programming and interactive web development.",
      duration: "6 Weeks",
      icon: "⚡"
    },
    {
      id: 3,
      title: "React JS",
      description: "Build modern applications using reusable components.",
      duration: "8 Weeks",
      icon: "⚛️"
    },
    {
      id: 4,
      title: "Node JS",
      description: "Learn backend development using JavaScript.",
      duration: "6 Weeks",
      icon: "🚀"
    }
  ];

  // Search functionality

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  // Enrollment functionality

  function handleEnroll(id) {
    setEnrolled((prev) =>
      prev.includes(id)
        ? prev.filter((courseId) => courseId !== id)
        : [...prev, id]
    );
  }

  return (
    <div className="app">

      <Header logo="LearnHub" navLinks={navLinks} />

      <main>

        {/* Hero Section */}

        <section className="hero" id="home">
          <h1>Welcome to LearnHub</h1>
          <p>Learn new skills and build your future.</p>
        </section>

        {/* Courses Section */}

        <section className="courses" id="courses">

          <h1>Available Courses</h1>

          <p className="section-description">
            Explore our courses and start your learning journey.
          </p>

          {/* Search Input */}

          <input
            className="search-input"
            type="search"
            aria-label="Search courses"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Course Statistics */}

          <div className="course-stats">

            <div className="stat-card">
              <h2>{courses.length}</h2>
              <p>Total Courses</p>
            </div>

            <div className="stat-card">
              <h2>{enrolled.length}</h2>
              <p>Enrolled Courses</p>
            </div>

          </div>

          {/* Dynamic Course Rendering */}

          <div className="course-container">

            {filteredCourses.map((course) => (
              <Card
                key={course.id}
                title={course.title}
                description={course.description}
                duration={course.duration}
                icon={course.icon}
                isEnrolled={enrolled.includes(course.id)}
                onEnroll={() => handleEnroll(course.id)}
              />
            ))}

          </div>

          {/* Conditional Rendering */}

          {filteredCourses.length === 0 && (
            <p className="no-results">
              No courses found.
            </p>
          )}

        </section>

        {/* Contact Section */}

        <section className="contact" id="contact">

          <h1>Contact Us</h1>

          <p className="section-description">
            Have any questions? Feel free to contact us.
          </p>

          <Form title="Send us a message" />

        </section>

      </main>

      <Footer company="LearnHub" year={2026} />

    </div>
  );
}

export default App;