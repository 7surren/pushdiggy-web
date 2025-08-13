import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import api from '../api/api';
const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    console.log(e); // Log the event object
    e.preventDefault();
    // e.stopImmediatePropagation(); // Temporarily removed to avoid the TypeError
    console.log('handleSubmit called');
    setIsSubmitting(true);

    try {
      const response = await api.post("/contact", formData);

      if (!response.ok) {
 console.error('Response not OK:', response);
      }

      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });

      // Reset message after 3 sec
      setTimeout(() => setIsSubmitted(false), 3000);
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
  

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-lg shadow-lg text-center max-w-md mx-4">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h2>
          <p className="text-gray-600">
            Thank you for contacting us. We'll get back to you within 24 hours.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
  {/* Gradient background */}
  <div className="absolute inset-0 bg-gradient-to-br from-[#AD1457] via-[#6A1B9A] to-[#FFC107]"></div>

  {/* Blurred glow elements */}
  <div className="absolute -top-20 -left-20 w-96 h-96 bg-pink-400 rounded-full blur-[120px] opacity-30"></div>
  <div className="absolute bottom-0 right-0 w-80 h-80 bg-amber-400 rounded-full blur-[100px] opacity-30"></div>

  {/* Overlay pattern */}
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.15),_transparent_70%)]"></div>

  {/* Content */}
  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
    {/* Tagline */}
    {/* <span className="inline-block bg-white/20 px-6 py-2 rounded-full text-sm font-semibold tracking-wide shadow-md mb-6">
      Let’s Build Something Great
    </span> */}

    {/* Title */}
    <h1 className="text-2xl md:text-5xl font-extrabold mb-0.5 leading-tight drop-shadow-lg font-serif text-[#D4AF37]">
      Contact Us
    </h1>

    {/* Subtitle */}
   {/* <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
      Ready to transform your business? Get in touch with our experts today.
    </p> */}

    {/* Button */}
    {/* <div className="mt-8">
      <button className="px-8 py-3 bg-white text-pink-50 font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-50 transition-transform duration-50">
        Get Started
      </button>
    </div> */}
  </div>
</section>


      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-b from-[#0a1f33] via-[#132d4e] to-[#0a1f33] relative overflow-hidden">
  {/* Decorative subtle texture */}
  <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]"></div>

  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

      {/* Contact Information */}
      <div>
        <h2 className="text-3xl font-serif font-bold text-[#FFD700] mb-8">
          Get in Touch
        </h2>
        <p className="text-lg text-gray-300 mb-8">
          We're here to help you with all your IT needs. Reach out through any of the following channels, and we'll respond promptly.
        </p>

        <div className="space-y-6">
          {[
            { icon: Phone, title: "Phone", value: "+91 86087-06864", note: "Mon-Fri 9:00 AM - 6:00 PM IST" },
            { icon: Mail, title: "Email", value: "pushdiggy@gmail.com", note: "We'll respond within 24 hours", link: "mailto:pushdiggy@gmail.com" },
            { icon: MapPin, title: "Office", value: "Acharapakkam, Chengalpattu, Tamil Nadu 603301" },
            { icon: Clock, title: "Business Hours", value: "Mon-Fri: 9:00 AM - 6:00 PM | Sat: 10:00 AM - 4:00 PM | Sun: Closed" }
          ].map((item, i) => (
            <div key={i} className="flex items-start space-x-4">
              <div className="bg-[#FFD700]/10 p-3 rounded-full border border-[#FFD700]/30">
                <item.icon className="h-6 w-6 text-[#FFD700]" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                {item.link ? (
                  <a href={item.link} className="text-[#FFD700] hover:underline">{item.value}</a>
                ) : (
                  <p className="text-gray-300">{item.value}</p>
                )}
                {item.note && <p className="text-sm text-gray-500">{item.note}</p>}
              </div>
            </div>
          ))}
        </div>

        {/* Emergency Support */}
        <div className="mt-8 p-6 bg-[#FFD700]/10 rounded-lg border border-[#FFD700]/30">
          <h3 className="text-lg font-semibold text-[#FFD700] mb-2">24/7 Emergency Support</h3>
          <p className="text-gray-300 mb-2">
            For critical system failures and urgent technical issues:
          </p>
          <p className="text-[#FFD700] font-semibold">Emergency Hotline: +91 86087-06864</p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-[#FFD700]/20">
        <h2 className="text-2xl font-serif font-bold text-[#FFD700] mb-6">Send us a Message</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input type="text" name="name" placeholder="Full Name *" required className="input-field bg-white/5 border border-[#FFD700]/20 text-white placeholder-gray-400" value={formData.name} onChange={handleChange} />
            <input type="email" name="email" placeholder="Email Address *" required className="input-field bg-white/5 border border-[#FFD700]/20 text-white placeholder-gray-400" value={formData.email} onChange={handleChange} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input type="tel" name="phone" placeholder="Phone Number" className="input-field bg-white/5 border border-[#FFD700]/20 text-white placeholder-gray-400" value={formData.phone} onChange={handleChange} />
            <select name="subject" required className="input-field bg-white/5 border border-[#FFD700]/20 text-blue placeholder-gray-400" value={formData.subject} onChange={handleChange}>
              <option value="">Select a subject</option>
              <option>General Inquiry</option>
              <option>Web Design</option>
              <option>Software Development</option>
              <option>Digital Marketing</option>
              <option>Sales and Services</option>
              <option>Networking</option>
              <option>Request Quote</option>
              <option>Partnership Opportunities</option>
            </select>
          </div>

          <textarea name="message" placeholder="Your message here..." rows="6" required className="input-field bg-white/5 border border-[#FFD700]/20 text-white placeholder-gray-400 resize-vertical" value={formData.message} onChange={handleChange}></textarea>

          <button type="submit" disabled={isSubmitting} className="w-full py-3 rounded-lg font-semibold bg-gradient-to-r from-[#FFD700] to-[#d4af37] text-[#0a1f33] hover:from-[#d4af37] hover:to-[#FFD700] transition duration-300 flex items-center justify-center">
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-[#0a1f33] mr-2"></div> Sending...
              </>
            ) : (
              <>
                <Send className="h-5 w-5 mr-2" /> Send Message
              </>
            )}
          </button>
          <p className="text-sm text-gray-400 text-center">By submitting, you agree to our Privacy Policy & Terms.</p>
        </form>
      </div>
    </div>
  </div>
</section>


      {/* Map Section */}
      <section className="py-20 bg-gradient-to-b from-[#0a1f33] to-[#1c3554] text-white relative">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-gold-500 mb-4">
        Visit Our Office
      </h2>
      <p className="text-lg text-gray-300 max-w-2xl mx-auto">
        Located in the heart of Tamil Nadu, we welcome you for in-person
        meetings and consultations.
      </p>
    </div>

    <div className="relative rounded-xl overflow-hidden shadow-2xl border-4 border-gold-500">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15586.920838872034!2d79.81774013273736!3d12.400985660569335!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a531739f7000001%3A0x99ffde6f6b507fac!2sSri%20Aatcheeswarar%20temple!5e0!3m2!1sen!2sin!4v1751439572358!5m2!1sen!2sin"
        width="100%"
        height="450"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>

      {/* Overlay Address Label */}
      <div className="absolute bottom-4 left-4 bg-[#0a1f33]/80 text-white px-6 py-3 rounded-lg shadow-lg backdrop-blur-md border border-gold-500">
        <h3 className="text-lg font-semibold">Sri Aatcheeswarar Temple</h3>
        <p className="text-sm text-gray-300">Acharapakkam, Tamil Nadu 603301</p>
      </div>
    </div>
  </div>

  {/* Decorative background pattern */}
  <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]"></div>
</section>

    </div>
  );
};

export default Contact;