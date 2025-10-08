'use client';
import { useState } from 'react';
import ShineButton from './ShineButton';

const ContactPage = () => {
  const [form, setForm] = useState({ 
    firstName: '', 
    lastName: '', 
    email: '', 
    workPhone: '', 
    cloudSpend: '', 
    helpWith: '', 
    message: '',
    marketingConsent: false
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const cloudSpendOptions = [
    'Less than $1,000',
    '$1,000 - $5,000',
    '$5,000 - $10,000',
    '$10,000 - $50,000',
    'More than $50,000'
  ];

  const helpWithOptions = [
    'General Inquiry',
    'Sales Inquiry',
    'Technical Support',
    'Partnership Inquiry',
    'Billing Question',
    'Other'
  ];

  const validateForm = () => {
    const errs = {};
    if (!form.firstName.trim()) errs.firstName = 'First name is required';
    if (!form.lastName.trim()) errs.lastName = 'Last name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) errs.email = 'Invalid email';
    if (!form.workPhone.trim()) errs.workPhone = 'Work phone is required';
    if (!form.cloudSpend) errs.cloudSpend = 'Please complete this required field.';
    if (!form.helpWith) errs.helpWith = 'Please complete this required field.';
    if (!form.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ 
      ...form, 
      [name]: type === 'checkbox' ? checked : value 
    });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    console.log('Form submitted:', form);
    setSubmitted(true);
    setForm({ 
      firstName: '', 
      lastName: '', 
      email: '', 
      workPhone: '', 
      cloudSpend: '', 
      helpWith: '', 
      message: '',
      marketingConsent: false
    });
    
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] text-[#111827]">
      {/* Hero Section with Image */}
      <div className="pt-24 pb-8">
        <div className="max-w-[1400px] mx-auto px-4 text-center">
          <div className="flex flex-col items-center mb-8">
            <img 
              src="/icons/contact-us.png" 
              alt="Contact Us" 
              className="w-20 h-20 mb-6"
            />
            <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#111827' }}>
              Contact Us
            </h1>
            <p className="text-xl max-w-3xl" style={{ color: '#4b5563' }}>
              Ready to transform your business with cloud solutions? Get in touch with our experts today.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pb-16">
        <div className="max-w-[1400px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* Left Side - Contact GenCloud */}
            <div className="bg-white rounded-2xl shadow-lg p-8" style={{ backgroundColor: '#ffffff', color: '#111827' }}>
              <h1 className="text-3xl font-bold mb-4" style={{ color: '#111827' }}>
                Contact GenCloud
              </h1>
              <p className="text-lg mb-8" style={{ color: '#4b5563' }}>
                Have a question about GenCloud or our services? Send us a message and we'll route it to the right team!
              </p>

              {submitted && (
                <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                  <p className="text-green-700 dark:text-green-300">
                    Thank you for your message! We'll get back to you soon.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* First Name & Last Name */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: '#374151' }}>
                      First Name*
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      placeholder="Enter your first name"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-gn-primary transition"
                      style={{ backgroundColor: '#ffffff', color: '#111827' }}
                    />
                    {errors.firstName && <div className="text-red-500 text-sm mt-1">{errors.firstName}</div>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: '#374151' }}>
                      Last Name*
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      placeholder="Enter your last name"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-gn-primary transition"
                      style={{ backgroundColor: '#ffffff', color: '#111827' }}
                    />
                    {errors.lastName && <div className="text-red-500 text-sm mt-1">{errors.lastName}</div>}
                  </div>
                </div>

                {/* Email & Work Phone */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: '#374151' }}>
                      Email*
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-gn-primary transition"
                      style={{ backgroundColor: '#ffffff', color: '#111827' }}
                    />
                    {errors.email && <div className="text-red-500 text-sm mt-1">{errors.email}</div>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: '#374151' }}>
                      Work Phone*
                    </label>
                    <input
                      type="tel"
                      name="workPhone"
                      value={form.workPhone}
                      onChange={handleChange}
                      placeholder="+1 (555) 123-4567"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-gn-primary transition"
                      style={{ backgroundColor: '#ffffff', color: '#111827' }}
                    />
                    {errors.workPhone && <div className="text-red-500 text-sm mt-1">{errors.workPhone}</div>}
                  </div>
                </div>

                {/* Cloud Spend Dropdown */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#374151' }}>
                    How much do you spend on cloud infrastructure per month?*
                  </label>
                  <select
                    name="cloudSpend"
                    value={form.cloudSpend}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-gn-primary transition"
                    style={{ backgroundColor: '#ffffff', color: '#111827' }}
                  >
                    <option value="">Please Select</option>
                    {cloudSpendOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                  {errors.cloudSpend && <div className="text-red-500 text-sm mt-1">{errors.cloudSpend}</div>}
                </div>

                {/* Help With Dropdown */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#374151' }}>
                    What can we help you with?*
                  </label>
                  <select
                    name="helpWith"
                    value={form.helpWith}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-gn-primary transition"
                    style={{ backgroundColor: '#ffffff', color: '#111827' }}
                  >
                    <option value="">Please Select</option>
                    {helpWithOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                  {errors.helpWith && <div className="text-red-500 text-sm mt-1">{errors.helpWith}</div>}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#374151' }}>
                    Message*
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={6}
                    placeholder="Tell us about your project or inquiry..."
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-gn-primary transition resize-none"
                    style={{ backgroundColor: '#ffffff', color: '#111827' }}
                  />
                  {errors.message && <div className="text-red-500 text-sm mt-1">{errors.message}</div>}
                </div>

                {/* Marketing Consent */}
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    name="marketingConsent"
                    checked={form.marketingConsent}
                    onChange={handleChange}
                    className="mt-1 w-4 h-4 text-gn-primary bg-gray-100 border-gray-300 rounded focus:ring-gn-primary focus:ring-2"
                  />
                  <label className="text-sm" style={{ color: '#4b5563' }}>
                    Yes, I'd like to receive marketing communications from GenCloud about its products and services. 
                    You have the right to withdraw your consent at any time. For more information visit our Privacy Policy.
                  </label>
                </div>

                {/* Submit Button */}
                <ShineButton
                  type="submit"
                  shine={false}
                  className="w-full bg-black hover:bg-gray-800 text-white px-6 py-4 rounded-lg transition-colors duration-200 font-semibold shadow-none"
                >
                  Contact Us
                </ShineButton>
              </form>
            </div>

            {/* Right Side - Schedule A Meeting */}
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center" style={{ backgroundColor: '#ffffff', color: '#111827' }}>
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-2" style={{ color: '#111827' }}>
                  Schedule A Meeting
                </h2>
                <div className="text-lg font-medium mb-6" style={{ color: '#6b7280' }}>
                  OR
                </div>
                <p className="leading-relaxed" style={{ color: '#4b5563' }}>
                  Take the next step in your cloud journey by booking a meeting with a GenCloud Advisor. 
                  Find a time that works for you.
                </p>
              </div>

              <ShineButton
                shine={false}
                onClick={() => window.open('https://calendly.com/genclouds', '_blank')}
                className="bg-black hover:bg-gray-800 text-white px-8 py-4 rounded-full transition-colors duration-200 font-semibold text-lg shadow-none"
              >
                Start Booking
              </ShineButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;