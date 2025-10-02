import { useState } from 'react';
import './InputForm.css';

const InputForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    phone: '',
    ssnLast4: ''
  });
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
    if (errors.files) {
      setErrors(prev => ({ ...prev, files: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.ssnLast4.trim()) {
      newErrors.ssnLast4 = 'Last 4 digits of SSN is required';
    } else if (!/^\d{4}$/.test(formData.ssnLast4)) {
      newErrors.ssnLast4 = 'Must be exactly 4 digits';
    }
    if (files.length === 0) {
      newErrors.files = 'Please upload at least one file';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit({ formData, files });
    }
  };

  const handleClear = () => {
    setFormData({
      name: '',
      email: '',
      address: '',
      phone: '',
      ssnLast4: ''
    });
    setFiles([]);
    setErrors({});
    // Reset file input
    document.getElementById('fileInput').value = '';
  };

  return (
    <div className="input-form-container">
      <div className="form-card">
        <h1>Credit Repair Letter Generator</h1>
        <p className="subtitle">Please provide your information to generate a legally compliant credit repair letter</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? 'error' : ''}
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="address">Address *</label>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows="3"
              className={errors.address ? 'error' : ''}
            />
            {errors.address && <span className="error-text">{errors.address}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number (Optional)</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="ssnLast4">Last 4 Digits of SSN *</label>
            <input
              type="text"
              id="ssnLast4"
              name="ssnLast4"
              value={formData.ssnLast4}
              onChange={handleChange}
              maxLength="4"
              placeholder="1234"
              className={errors.ssnLast4 ? 'error' : ''}
            />
            {errors.ssnLast4 && <span className="error-text">{errors.ssnLast4}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="fileInput">Upload Documents (PDFs, Images) *</label>
            <input
              type="file"
              id="fileInput"
              multiple
              accept=".pdf,.jpg,.jpeg,.png,.gif"
              onChange={handleFileChange}
              className={errors.files ? 'error' : ''}
            />
            {files.length > 0 && (
              <div className="file-list">
                {files.map((file, index) => (
                  <span key={index} className="file-item">{file.name}</span>
                ))}
              </div>
            )}
            {errors.files && <span className="error-text">{errors.files}</span>}
          </div>

          <div className="button-group">
            <button type="submit" className="btn-primary">
              Generate My Credit Repair Letter
            </button>
            <button type="button" className="btn-secondary" onClick={handleClear}>
              Clear Form
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InputForm;
