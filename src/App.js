/*
Name: Gustavo
Student ID: 101488574
*/
import React, { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    email: '',
    fullName: '',
    address1: '',
    address2: '',
    city: '',
    province: '',
    postalCode: '',
    agree: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const provinces = [
    'Alberta',
    'British Columbia',
    'Manitoba',
    'New Brunswick',
    'Newfoundland and Labrador',
    'Nova Scotia',
    'Ontario',
    'Prince Edward Island',
    'Quebec',
    'Saskatchewan',
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const addressCombined = formData.address2
    ? `${formData.address1}, ${formData.address2}`
    : formData.address1;

  return (
    <div className="container my-4">
      <div className="form-wrapper p-4">
        <h2 className="text-center mb-4">Data Entry Form</h2>
        <form onSubmit={handleSubmit}>
          <div className="row g-3 mb-3">
            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="mb-1 fw-semibold">Address</div>
          <div className="row g-3 mb-3">
            <div className="col-12">
              <input
                type="text"
                className="form-control"
                name="address1"
                placeholder="1234 Main St"
                value={formData.address1}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-12">
              <div className="mb-1">Address 2</div>
              <input
                type="text"
                className="form-control"
                name="address2"
                placeholder="Apartment, studio, or floor"
                value={formData.address2}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="row g-3 mb-3">
            <div className="col-md-5">
              <label className="form-label">City</label>
              <input
                type="text"
                className="form-control"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Province</label>
              <select
                className="form-select"
                name="province"
                value={formData.province}
                onChange={handleChange}
                required
              >
                <option value="">Choose...</option>
                {provinces.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-3">
              <label className="form-label">Postal Code</label>
              <input
                type="text"
                className="form-control"
                name="postalCode"
                value={formData.postalCode}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-check mb-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="agree"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="agree">
              Agree Terms &amp; Condition?
            </label>
          </div>

          <button type="submit" className="btn btn-purple w-100">Submit</button>
        </form>

        {submitted && (
          <div className="result mt-4">
            <div><span className="result-label">Email:</span> {formData.email}</div>
            <div><span className="result-label">Full Name:</span> {formData.fullName}</div>
            <div><span className="result-label">Address:</span> {addressCombined}</div>
            <div><span className="result-label">City:</span> {formData.city}</div>
            <div><span className="result-label">Province:</span> {formData.province}</div>
            <div><span className="result-label">Postal Code:</span> {formData.postalCode}</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

