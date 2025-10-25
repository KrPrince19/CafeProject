"use client";
import { useState } from "react";

// *** ACTION REQUIRED: YOU MUST REPLACE THIS LINE ***
// 3. Replace the placeholder URL below with the unique Formspree URL for your form.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xpwoablp";

export default function Contact() {
  const [status, setStatus] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('Message sent successfully! We will get back to you soon.');
        setFormData({ name: '', email: '', message: '' }); // Clear the form
      } else {
        // You should check Formspree's documentation for specific error handling.
        setStatus('An error occurred. Please try again.');
      }
    } catch (error) {
      console.error('Submission Error:', error);
      setStatus('Failed to connect to the server. Please check your network.');
    }
  };

  return (
    <section id="contact" className="py-20 px-6 bg-[#f9e7dc] text-center">
      <h1 className="text-4xl font-extrabold text-[#b67b50] mb-10">Contact Us 📬</h1>
      
      <form onSubmit={handleSubmit} className="max-w-xl mx-auto flex flex-col gap-6 p-8 bg-white rounded-xl shadow-2xl">
        
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="border border-gray-300 rounded-lg px-5 py-3 focus:ring-2 focus:ring-[#b67b50] focus:border-transparent transition duration-300"
        />
        
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="border border-gray-300 rounded-lg px-5 py-3 focus:ring-2 focus:ring-[#b67b50] focus:border-transparent transition duration-300"
        />
        
        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
          className="border border-gray-300 rounded-lg px-5 py-3 h-36 focus:ring-2 focus:ring-[#b67b50] focus:border-transparent transition duration-300 resize-none"
        />
        
        <button 
          type="submit" 
          disabled={status === 'Sending...'}
          className="bg-[#b67b50] text-white font-bold rounded-lg px-6 py-3 mt-2 hover:bg-[#9a623d] transition duration-300 ease-in-out disabled:bg-gray-400 disabled:cursor-not-allowed shadow-md"
        >
          {status === 'Sending...' ? 'Sending...' : 'Send Message'}
        </button>

        {status && status !== 'Sending...' && (
            <p className={`text-sm font-medium mt-3 ${status.includes('successfully') ? 'text-green-600' : 'text-red-600'}`}>
                {status}
            </p>
        )}
      </form>
    </section>
  );
}
