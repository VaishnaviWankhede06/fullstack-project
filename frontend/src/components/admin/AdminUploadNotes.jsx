// components/admin/AdminUploadNotes.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';

const AdminUploadNotes = () => {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ courseId: '', title: '', file: null });

  useEffect(() => {
    axios.get('http://localhost:5000/api/courses').then(res => setCourses(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('title', form.title);
    data.append('courseId', form.courseId);
    data.append('file', form.file);

    await axios.post('http://localhost:5000/api/notes/admin/upload', data);
    alert('Note uploaded successfully!');
    setForm({ courseId: '', title: '', file: null });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-6 bg-white shadow rounded">
      <select
        value={form.courseId}
        onChange={e => setForm({ ...form, courseId: e.target.value })}
        className="border px-4 py-2 rounded w-full"
      >
        <option value="">Select Course</option>
        {courses.map(course => (
          <option key={course._id} value={course._id}>{course.title}</option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Note Title"
        value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })}
        className="border px-4 py-2 rounded w-full"
      />

      <input
        type="file"
        onChange={e => setForm({ ...form, file: e.target.files[0] })}
        className="w-full"
      />

      <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded">
        Upload Note
      </button>
    </form>
  );
};

export default AdminUploadNotes;
