import { useState } from 'react';

const ContactForm = ({ onClose }) => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = 'Name is required';
    if (!form.email) errs.email = 'Email is required';
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) errs.email = 'Invalid email';
    if (!form.message) errs.message = 'Message is required';
    return errs;
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      // Here you would handle the form submission (e.g., API call)
    }
  };

  return (
    <div className="relative w-full max-w-xl p-6 md:p-14 bg-white/70 dark:bg-gray-900/80 rounded-3xl shadow-2xl border border-white/30 dark:border-gray-700/30 backdrop-blur-lg mx-auto animate-fade-in">
      <button
        onClick={onClose}
        className="absolute top-4 right-6 text-gray-400 hover:text-gn-primary dark:hover:text-purple-400 text-3xl font-bold transition-colors focus:outline-none"
        aria-label="Close"
        type="button"
      >
        &times;
      </button>
      <h2 className="text-3xl md:text-4xl font-extrabold mb-6 text-center bg-clip-text bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-400 dark:to-purple-200 text-transparent drop-shadow-xl">
        Contact Us
      </h2>
      {submitted ? (
        <div className="text-green-600 text-center text-lg font-semibold py-8">Thank you for reaching out!</div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-base font-semibold mb-2 text-gray-700 dark:text-gray-200">Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 focus:outline-none focus:ring-2 focus:ring-gn-primary dark:focus:ring-purple-400 text-gray-900 dark:text-white text-lg shadow-sm transition"
              placeholder="Your Name"
            />
            {errors.name && <div className="text-red-500 text-xs mt-1">{errors.name}</div>}
          </div>
          <div>
            <label className="block text-base font-semibold mb-2 text-gray-700 dark:text-gray-200">Email</label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 focus:outline-none focus:ring-2 focus:ring-gn-primary dark:focus:ring-purple-400 text-gray-900 dark:text-white text-lg shadow-sm transition"
              placeholder="you@email.com"
              type="email"
            />
            {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email}</div>}
          </div>
          <div>
            <label className="block text-base font-semibold mb-2 text-gray-700 dark:text-gray-200">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 focus:outline-none focus:ring-2 focus:ring-gn-primary dark:focus:ring-purple-400 text-gray-900 dark:text-white text-lg shadow-sm transition"
              placeholder="How can we help you?"
              rows={5}
            />
            {errors.message && <div className="text-red-500 text-xs mt-1">{errors.message}</div>}
          </div>
          <button
            type="submit"
            className="w-full py-3 px-6 bg-gradient-to-r from-gn-primary to-purple-400 dark:from-purple-500 dark:to-purple-700 text-white font-bold rounded-2xl shadow-xl hover:scale-105 hover:shadow-2xl transition-all text-lg mt-2"
          >
            Send Message
          </button>
        </form>
      )}
    </div>
  );
};

export default ContactForm; 