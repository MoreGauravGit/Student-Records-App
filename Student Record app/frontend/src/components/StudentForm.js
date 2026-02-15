import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import '../App.css';

const StudentForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    name: '',
    rollNo: '',
    department: '',
    year: '',
    email: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Fetch student data if in edit mode
  useEffect(() => {
    if (isEditMode) {
      fetchStudent();
    }
  }, [id]);

  const fetchStudent = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:5000/api/students/${id}`);
      const student = response.data.data;
      setFormData({
        name: student.name || '',
        rollNo: student.rollNo || '',
        department: student.department || '',
        year: student.year || '',
        email: student.email || '',
      });
      setLoading(false);
    } catch (error) {
      console.error('Error fetching student:', error);
      setMessage({
        type: 'error',
        text: 'Failed to load student data. Please try again.',
      });
      setLoading(false);
    }
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear error for this field
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.rollNo.trim()) {
      newErrors.rollNo = 'Roll number is required';
    }

    if (!formData.department.trim()) {
      newErrors.department = 'Department is required';
    }

    if (!formData.year) {
      newErrors.year = 'Year is required';
    } else if (formData.year < 1 || formData.year > 5) {
      newErrors.year = 'Year must be between 1 and 5';
    }

    if (formData.email && !/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      const url = isEditMode
        ? `http://localhost:5000/api/students/${id}`
        : 'http://localhost:5000/api/students';

      const method = isEditMode ? 'put' : 'post';

      await axios[method](url, formData);

      setMessage({
        type: 'success',
        text: isEditMode
          ? 'Student updated successfully!'
          : 'Student added successfully!',
      });

      // Redirect to list after 1.5 seconds
      setTimeout(() => {
        navigate('/');
      }, 1500);
    } catch (error) {
      console.error('Error saving student:', error);
      const errorMessage =
        error.response?.data?.message ||
        (isEditMode
          ? 'Failed to update student. Please try again.'
          : 'Failed to add student. Please try again.');
      setMessage({
        type: 'error',
        text: errorMessage,
      });
      setLoading(false);
    }
  };

  if (loading && isEditMode) {
    return (
      <div className="card">
        <div className="loading">Loading student data...</div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h2>{isEditMode ? 'Edit Student' : 'Add New Student'}</h2>
        <p>{isEditMode ? 'Update student information' : 'Enter student details'}</p>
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

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">
            Name <span style={{ color: 'red' }}>*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? 'error' : ''}
            placeholder="Enter student name"
          />
          {errors.name && (
            <div className="error-message">{errors.name}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="rollNo">
            Roll Number <span style={{ color: 'red' }}>*</span>
          </label>
          <input
            type="text"
            id="rollNo"
            name="rollNo"
            value={formData.rollNo}
            onChange={handleChange}
            className={errors.rollNo ? 'error' : ''}
            placeholder="Enter roll number"
          />
          {errors.rollNo && (
            <div className="error-message">{errors.rollNo}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="department">
            Department <span style={{ color: 'red' }}>*</span>
          </label>
          <input
            type="text"
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            className={errors.department ? 'error' : ''}
            placeholder="Enter department"
          />
          {errors.department && (
            <div className="error-message">{errors.department}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="year">
            Year <span style={{ color: 'red' }}>*</span>
          </label>
          <select
            id="year"
            name="year"
            value={formData.year}
            onChange={handleChange}
            className={errors.year ? 'error' : ''}
          >
            <option value="">Select Year</option>
            <option value="1">1st Year</option>
            <option value="2">2nd Year</option>
            <option value="3">3rd Year</option>
            <option value="4">4th Year</option>
            <option value="5">5th Year</option>
          </select>
          {errors.year && (
            <div className="error-message">{errors.year}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'error' : ''}
            placeholder="Enter email address (optional)"
          />
          {errors.email && (
            <div className="error-message">{errors.email}</div>
          )}
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading
              ? 'Saving...'
              : isEditMode
              ? 'Update Student'
              : 'Add Student'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/')}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default StudentForm;
