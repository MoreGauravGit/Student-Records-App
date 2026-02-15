import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import '../App.css';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Fetch all students
  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/students');
      setStudents(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching students:', error);
      setMessage({
        type: 'error',
        text: 'Failed to load students. Please try again.',
      });
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Delete student
  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      try {
        await axios.delete(`http://localhost:5000/api/students/${id}`);
        setMessage({
          type: 'success',
          text: 'Student deleted successfully!',
        });
        fetchStudents();
        // Clear message after 3 seconds
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      } catch (error) {
        console.error('Error deleting student:', error);
        setMessage({
          type: 'error',
          text: 'Failed to delete student. Please try again.',
        });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      }
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2>Student Records</h2>
        <p>Manage all student information</p>
      </div>

      {message.text && (
        <div className={`message message-${message.type}`}>
          <span>{message.text}</span>
          <button
            className="message-close"
            onClick={() => setMessage({ type: '', text: '' })}
          >
            ×
          </button>
        </div>
      )}

      <div style={{ marginBottom: '20px' }}>
        <Link to="/add" className="btn btn-primary">
          + Add New Student
        </Link>
      </div>

      {loading ? (
        <div className="loading">Loading students...</div>
      ) : students.length === 0 ? (
        <div className="empty-state">
          <h3>No Students Found</h3>
          <p>Get started by adding your first student record.</p>
          <Link to="/add" className="btn btn-primary">
            Add Student
          </Link>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Roll No</th>
                <th>Department</th>
                <th>Year</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id}>
                  <td>{student.name}</td>
                  <td>{student.rollNo}</td>
                  <td>{student.department}</td>
                  <td>{student.year}</td>
                  <td>{student.email || 'N/A'}</td>
                  <td>
                    <div className="action-buttons">
                      <Link
                        to={`/edit/${student._id}`}
                        className="btn btn-success btn-small"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(student._id, student.name)}
                        className="btn btn-danger btn-small"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentList;
