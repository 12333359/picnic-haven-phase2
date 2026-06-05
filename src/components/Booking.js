import { useState } from 'react';

function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    people: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! Your picnic booking has been received.`);
    setFormData({ name: '', date: '', people: '', message: '' });
  };

  return (
    <div className="booking-page">
      <h2>📅 Book Your Picnic</h2>
      <form onSubmit={handleSubmit}>
        <label>Full Name:</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} required />

        <label>Date:</label>
        <input type="date" name="date" value={formData.date} onChange={handleChange} required />

        <label>Number of People:</label>
        <select name="people" value={formData.people} onChange={handleChange} required>
          <option value="">Select</option>
          <option>1-2</option>
          <option>3-5</option>
          <option>6-10</option>
          <option>10+</option>
        </select>

        <label>Special Requests:</label>
        <textarea name="message" value={formData.message} onChange={handleChange} rows="3"></textarea>

        <button type="submit">Reserve Spot</button>
      </form>
    </div>
  );
}

export default Booking;