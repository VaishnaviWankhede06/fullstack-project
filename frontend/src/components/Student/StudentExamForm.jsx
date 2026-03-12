import { useState, useEffect } from "react";
import axios from "axios";

const StudentExamForm = () => {
  const [form, setForm] = useState({
    studentName: "",
    email: "",
    course: "",
    examType: "",
    preferredDate: "",
    message: "",
  });

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    // ✅ Fetch all courses
    axios.get("http://localhost:5000/api/courses")
      .then((res) => setCourses(res.data))
      .catch((err) => console.error("Error fetching courses:", err));

    // ✅ Load student info from localStorage
    const student = JSON.parse(localStorage.getItem("student"));
    if (student) {
      const courseId = student?.course?._id;
      setForm((prev) => ({
        ...prev,
        studentName: student.name || "",
        email: student.email || "",
        course: courseId && courseId !== "undefined" ? courseId : "",
      }));
    }
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    console.log("Submitting:", form);

    if (!form.course || form.course === "") {
      alert("Please select a course");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/exam-forms", form);
      alert("✅ Exam form submitted successfully!");
      setForm((prev) => ({
        ...prev,
        examType: "",
        preferredDate: "",
        message: "",
      }));
    } catch (error) {
      console.error("Form submission error:", error);
      alert("❌ Failed to submit exam form");
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto bg-white shadow-md rounded-md mt-4">
      <h2 className="text-2xl font-bold mb-4">📝 Exam Registration Form</h2>

      <input
        name="studentName"
        value={form.studentName}
        onChange={handleChange}
        placeholder="Full Name"
        className="w-full border p-2 mb-3 rounded"
        disabled
      />

      <input
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email"
        className="w-full border p-2 mb-3 rounded"
        disabled
      />

      <select
        name="course"
        value={form.course}
        onChange={handleChange}
        className="w-full border p-2 mb-3 rounded"
      >
        <option value="">-- Select Course --</option>
        {courses.map((course) => (
          <option key={course._id} value={course._id}>
            {course.title}
          </option>
        ))}
      </select>

      <input
        name="examType"
        value={form.examType}
        onChange={handleChange}
        placeholder="Exam Type (e.g., Final, Test)"
        className="w-full border p-2 mb-3 rounded"
      />

      <input
        type="date"
        name="preferredDate"
        value={form.preferredDate}
        onChange={handleChange}
        className="w-full border p-2 mb-3 rounded"
      />

      <textarea
        name="message"
        value={form.message}
        onChange={handleChange}
        placeholder="Message (optional)"
        className="w-full border p-2 mb-3 rounded"
        rows={4}
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
      >
        Submit
      </button>
    </div>
  );
};

export default StudentExamForm;
