import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle, Star, Users, Award, TrendingUp, Camera, Printer, Globe, Smartphone, Briefcase, Edit, Save, X } from 'lucide-react';
import ConfettiSpray from "../components/ConfettiRain";
import api from '../api/api';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const [totalClientCount, setTotalClientCount] = useState(0);
  const [statsLoading, setStatsLoading] = useState(true);
  const [stats, setStats] = useState({
    monthsExperience: '6+',
    uptimeGuarantee: '99.9%',
    projectsCompleted: '5+'
  });
  const [isEditingStats, setIsEditingStats] = useState(false);
  const [editingStats, setEditingStats] = useState({
    monthsExperience: '',
    uptimeGuarantee: '',
    projectsCompleted: ''
  });
  const navigate = useNavigate();
  const location = useLocation();
  const { isAdmin } = useAuth();

  // Check if user came from splash screen
  useEffect(() => {
    const fromSplash = sessionStorage.getItem('fromSplash');
    if (fromSplash === 'true') {
      setShowConfetti(true);
      sessionStorage.removeItem('fromSplash'); // Clear the flag
    }
  }, []);

  // Fetch services from backend
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await api.get('/services');
        setServices(res.data);
      } catch (err) {
        // handle error
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  // Fetch total client count and stats
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch total client count
        console.log('Fetching total client count...');
        const clientRes = await api.get('/clients/count');
        console.log('Total client count response:', clientRes.data);
        setTotalClientCount(clientRes.data.count);

        // Fetch stats
        console.log('Fetching stats...');
        const statsRes = await api.get('/stats');
        console.log('Stats response:', statsRes.data);
        setStats(statsRes.data);
      } catch (err) {
        console.error('Error fetching data:', err);
        setTotalClientCount(0);
      } finally {
        setStatsLoading(false);
      }
    };
    fetchData();
  }, []);

  const featuredServices = services.slice(0, 3);

  // Handle stats editing
  const handleEditStats = () => {
    console.log('Current stats:', stats);
    setEditingStats({
      monthsExperience: stats.monthsExperience || '',
      uptimeGuarantee: stats.uptimeGuarantee || '',
      projectsCompleted: stats.projectsCompleted || ''
    });
    setIsEditingStats(true);
  };

  const handleCancelEdit = () => {
    setIsEditingStats(false);
    setEditingStats({
      monthsExperience: '',
      uptimeGuarantee: '',
      projectsCompleted: ''
    });
  };

  const handleSaveStats = async () => {
    try {
      console.log('Sending stats update:', editingStats);
      console.log('Authorization header:', api.defaults.headers.common['Authorization']);
      
      // Check if user is logged in and is admin
      if (!isAdmin) {
        alert('You must be logged in as an admin to update stats.');
        return;
      }
      
      // Validate that all fields have values
      if (!editingStats.monthsExperience || !editingStats.uptimeGuarantee || !editingStats.projectsCompleted) {
        alert('All fields are required. Please fill in all the stats values.');
        return;
      }
      
      const res = await api.put('/stats', editingStats);
      console.log('Stats update response:', res.data);
      setStats(res.data.stats);
      setIsEditingStats(false);
      alert('Stats updated successfully!');
    } catch (err) {
      console.error('Error updating stats:', err);
      console.error('Error response:', err.response?.data);
      
      if (err.response?.status === 401) {
        alert('Authentication failed. Please log in as an admin.');
      } else if (err.response?.status === 403) {
        alert('Access denied. Admin privileges required.');
      } else if (err.response?.status === 400) {
        alert(`Validation error: ${err.response?.data?.error || 'Invalid data'}`);
      } else {
        alert('Error updating stats. Please try again.');
      }
    }
  };

  const handleStatsChange = (field, value) => {
    setEditingStats(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Service categories with icons and descriptions (showing only 3 on home page)
  const serviceCategories = [
    {
      name: 'Camera Services',
      icon: Camera,
      description: 'Professional camera installation and surveillance solutions',
      color: 'from-indigo-500 to-purple-600',
      category: 'camera'
    },
    {
      name: 'Website Services',
      icon: Globe,
      description: 'Custom website development and web solutions',
      color: 'from-emerald-500 to-teal-500',
      category: 'website'
    },
    {
      name: 'Digital Marketing',
      icon: TrendingUp,
      description: 'Digital marketing and online promotion services',
      color: 'from-pink-600 to-purple-600',
      category: 'digital-marketing'
    }
  ];

  // Function to get icon based on service category
  const getServiceIcon = (service) => {
    const categoryMap = {
      'camera': Camera,
      'printer': Printer,
      'website': Globe,
      'digital-marketing': TrendingUp,
      'mobile-app': Smartphone,
      'it-consultation': Briefcase
    };
    
    const IconComponent = categoryMap[service.category] || TrendingUp;
    return <IconComponent className="h-8 w-8 text-white" />;
  };

  // Function to get gradient color based on service category
  const getServiceColor = (service) => {
    const colorMap = {
      'camera': 'from-purple-600 to-blue-600',
      'printer': 'from-orange-600 to-red-600',
      'website': 'from-green-600 to-teal-600',
      'digital-marketing': 'from-pink-600 to-purple-600',
      'mobile-app': 'from-indigo-600 to-blue-600',
      'it-consultation': 'from-amber-600 to-orange-600'
    };
    
    return colorMap[service.category] || 'from-blue-600 to-purple-600';
  };

  const testimonials = [
    {
      id: 1,
      content: "PUSH DIGGY transformed our online presence. Highly recommend!",
      name: "Divya",
      role: "Lab Quality Manager",
      company: "APH",
      rating: 5,
      image: "/images/testimonial2.jpg",
    },
    {
      id: 2,
      content:
        "Professional, dedicated, and skilled. Our project was in good hands.",
      name: "Soundarya",
      role: "Ophthal Camp Incharge",
      company: "APH",
      rating: 5,
      image: '/images/testimonial3.jpg',
    },
    {
      id: 3,
      content:
        "Excellent support and expertise. Our go-to partner for IT solutions.",
      name: "Aadarsh",
      role: "ICU Co-Ordinator",
      company: "APH",
      rating: 5,
      image: '/images/testimonial4.jpg',
    },
  ];

  return (
    <div className="min-h-screen">
      {showConfetti && <ConfettiSpray />}
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-600 via-purple-700 to-purple-800 text-white py-20">


        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Transform Your Business with
              <span className="block text-amber-300">Next-Gen IT Solutions</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Empowering businesses through innovative technology solutions,
              expert consulting, and reliable support services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/services"
                className="bg-white text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-50 transition-colors duration-300 flex items-center justify-center"

              >
                Explore Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/contact"
                className="relative px-8 py-3 rounded-lg font-semibold text-white transition-all duration-300 
before:absolute before:inset-0 before:rounded-lg before:p-[2px] before:bg-gradient-to-r before:from-indigo-500 before:to-purple-500 before:-z-10 hover:before:opacity-80 hover:text-indigo-500 hover:bg-white"

              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-50 via-white to-pink-50">
  {/* Decorative Background Shapes */}
  <div className="absolute top-0 left-0 w-72 h-72 bg-pink-100 rounded-full blur-3xl opacity-30 -z-10"></div>
  <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30 -z-10"></div>

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Section Header */}
    <div className="text-center mb-20">
      <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-indigo-800 via-pink-600 to-amber-500 bg-clip-text text-transparent mb-4">
        Our Service Categories
      </h2>
      <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
        Comprehensive IT solutions designed to accelerate your business growth and digital transformation.
      </p>
    </div>

    {/* Service Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {serviceCategories.map((category) => (
        <button
          key={category.name}
          onClick={() => navigate(`/${category.category}-services`)}
          className="relative group rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-md border border-gray-100 hover:-translate-y-2"
        >
          {/* Gradient Border Glow */}
          <div className={`absolute inset-0 rounded-2xl p-[2px] bg-gradient-to-r ${category.color} opacity-60 group-hover:opacity-100 transition-opacity duration-500`}>
            <div className="w-full h-full bg-white rounded-2xl"></div>
          </div>

          {/* Icon Circle */}
          <div className={`relative z-10 w-20 h-20 bg-gradient-to-r ${category.color} rounded-full flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
            <category.icon className="h-10 w-10 text-white" />
          </div>

          {/* Text Content */}
          <h3 className="relative z-10 text-xl font-bold text-gray-900 mb-3">{category.name}</h3>
          <p className="relative z-10 text-gray-600 text-sm leading-relaxed">
            {category.description}
          </p>
        </button>
      ))}
    </div>
  </div>
</section>


      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isAdmin && (
            <div className="flex justify-end mb-6">
              {!isEditingStats ? (
                <button
                  onClick={handleEditStats}
                  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Edit className="h-4 w-4" />
                  Edit Stats
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={handleSaveStats}
                    className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Save className="h-4 w-4" />
                    Save
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="flex items-center gap-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <X className="h-4 w-4" />
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
  {/* Card: Total Clients */}
  <div className="bg-white rounded-2xl shadow-md hover:shadow-xl p-6 text-center border border-blue-100 transition-all duration-300 group hover:-translate-y-1">
    <div className="bg-gradient-to-br from-blue-500 to-indigo-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-105 transition-transform duration-300">
      <Users className="h-8 w-8 text-white" />
    </div>
    <h3 className="text-3xl font-extrabold text-gray-900">
      {statsLoading ? (
        <div className="animate-pulse bg-gray-300 h-8 w-16 rounded mx-auto" />
      ) : (
        `${totalClientCount}+`
      )}
    </h3>
    <p className="text-gray-600 mt-1">Total Clients</p>
  </div>

  {/* Card: Months Experience */}
  <div className="bg-white rounded-2xl shadow-md hover:shadow-xl p-6 text-center border border-pink-100 transition-all duration-300 group hover:-translate-y-1">
    <div className="bg-gradient-to-br from-pink-500 to-rose-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-105 transition-transform duration-300">
      <Award className="h-8 w-8 text-white" />
    </div>
    {isEditingStats ? (
      <input
        type="text"
        value={editingStats.monthsExperience}
        onChange={(e) => handleStatsChange('monthsExperience', e.target.value)}
        className="text-3xl font-extrabold text-gray-900 text-center bg-transparent border-b-2 border-pink-500 focus:outline-none w-full"
      />
    ) : (
      <h3 className="text-3xl font-extrabold text-gray-900">{stats.monthsExperience}</h3>
    )}
    <p className="text-gray-600 mt-1">Months Experience</p>
  </div>

  {/* Card: Uptime Guarantee */}
  <div className="bg-white rounded-2xl shadow-md hover:shadow-xl p-6 text-center border border-amber-100 transition-all duration-300 group hover:-translate-y-1">
    <div className="bg-gradient-to-br from-amber-500 to-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-105 transition-transform duration-300">
      <TrendingUp className="h-8 w-8 text-white" />
    </div>
    {isEditingStats ? (
      <input
        type="text"
        value={editingStats.uptimeGuarantee}
        onChange={(e) => handleStatsChange('uptimeGuarantee', e.target.value)}
        className="text-3xl font-extrabold text-gray-900 text-center bg-transparent border-b-2 border-amber-500 focus:outline-none w-full"
      />
    ) : (
      <h3 className="text-3xl font-extrabold text-gray-900">{stats.uptimeGuarantee}</h3>
    )}
    <p className="text-gray-600 mt-1">Uptime Guarantee</p>
  </div>

  {/* Card: Projects Completed */}
  <div className="bg-white rounded-2xl shadow-md hover:shadow-xl p-6 text-center border border-teal-100 transition-all duration-300 group hover:-translate-y-1">
    <div className="bg-gradient-to-br from-teal-500 to-emerald-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-105 transition-transform duration-300">
      <CheckCircle className="h-8 w-8 text-white" />
    </div>
    {isEditingStats ? (
      <input
        type="text"
        value={editingStats.projectsCompleted}
        onChange={(e) => handleStatsChange('projectsCompleted', e.target.value)}
        className="text-3xl font-extrabold text-gray-900 text-center bg-transparent border-b-2 border-teal-500 focus:outline-none w-full"
      />
    ) : (
      <h3 className="text-3xl font-extrabold text-gray-900">{stats.projectsCompleted}</h3>
    )}
    <p className="text-gray-600 mt-1">Projects Completed</p>
  </div>
</div>

        </div>
      </section>

      {/* Featured Services Section */}
      {/* <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Featured Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive IT solutions designed to accelerate your business
              growth and digital transformation.
            </p>
          </div>

          {loading ? (
            <div className="text-center text-xl text-gray-600">
              Loading services...
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredServices.map((service) => (
                <div
                  key={service._id}
                  className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="text-center">
                    <div className={`w-16 h-16 bg-gradient-to-r ${getServiceColor(service)} rounded-full flex items-center justify-center mx-auto mb-6`}>
                      {getServiceIcon(service)}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                      {service.name}
                    </h3>
                    <p className="text-gray-600 mb-6">{service.description}</p>
                    <div className="text-2xl font-bold text-blue-600 mb-6">
                      {service.price}
                    </div>
                    <ul className="space-y-2 mb-8">
                      {service.features &&
                        service.features.slice(0, 3).map((feature, index) => (
                          <li
                            key={index}
                            className="flex items-center text-gray-600"
                          >
                            <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                            {feature}
                          </li>
                        ))}
                    </ul>
                    <Link
                      to="/services"
                      className="block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
            >
              View All Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section> */}

      {/* Why Choose Us */}
      <section className="relative py-20">
  {/* Background Gradient Layer */}
  <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-amber-50"></div>

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Header */}
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
        Why Choose <span className="text-indigo-600">PUSH DIGGY?</span>
      </h2>
      <p className="text-xl text-gray-700 max-w-2xl mx-auto">
        We combine technical expertise with business insight to deliver solutions that drive real results.
      </p>
    </div>

    {/* Feature Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {/* Card 1 */}
      <div className="bg-white border-t-4 border-indigo-500 rounded-xl shadow-lg p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
        <div className="bg-gradient-to-br from-indigo-500 to-indigo-700 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
          <Award className="h-10 w-10 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Expert Team</h3>
        <p className="text-gray-600">
          Our certified professionals bring years of experience and cutting-edge expertise to every project.
        </p>
      </div>

      {/* Card 2 */}
      <div className="bg-white border-t-4 border-emerald-500 rounded-xl shadow-lg p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
        <div className="bg-gradient-to-br from-emerald-400 to-teal-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
          <CheckCircle className="h-10 w-10 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Proven Results</h3>
        <p className="text-gray-600">
          Track record of successful implementations and satisfied clients across various industries.
        </p>
      </div>

      {/* Card 3 */}
      <div className="bg-white border-t-4 border-rose-500 rounded-xl shadow-lg p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
        <div className="bg-gradient-to-br from-rose-500 to-pink-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
          <Users className="h-10 w-10 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">24/7 Support</h3>
        <p className="text-gray-600">
          Round-the-clock support ensures your systems are always running smoothly and efficiently.
        </p>
      </div>
    </div>
  </div>
</section>


      {/* Testimonials */}
      <section className="relative py-20">
  {/* Background Layer */}
  <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-white to-amber-50"></div>

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Header */}
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
        What Our Clients Say
      </h2>
      <p className="text-xl text-gray-700 max-w-2xl mx-auto">
        Don't just take our word for it. Here's what our satisfied clients have to say about our services.
      </p>
    </div>

    {/* Testimonials Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
      {testimonials.map((testimonial) => (
        <div
          key={testimonial.id}
          className="group relative bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl shadow-lg p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
        >
          {/* Rating */}
          <div className="flex items-center mb-4">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star
                key={i}
                className="h-6 w-6 text-amber-400 fill-current transition-transform duration-300 group-hover:scale-110"
              />
            ))}
          </div>

          {/* Testimonial Text */}
          <p className="text-gray-700 mb-6 italic leading-relaxed">
            "{testimonial.content}"
          </p>

          {/* Client Info */}
          <div className="flex items-center">
            <img
              src={testimonial.image}
              alt={testimonial.name}
              className="w-14 h-14 rounded-full mr-4 border-2 border-amber-400 shadow-md"
            />
            <div>
              <div className="font-semibold text-gray-900 text-lg">
                {testimonial.name}
              </div>
              <div className="text-sm text-gray-500">
                {testimonial.role}, {testimonial.company}
              </div>
            </div>
          </div>

          {/* Glow Accent */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-400 to-pink-500 rounded-2xl opacity-0 group-hover:opacity-20 transition duration-500"></div>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* CTA Section */}
      <section className="bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl mb-8 text-cyan-200 max-w-2xl mx-auto">
 Get in touch with our experts today and discover how we can help you
            achieve your technology goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-pink-600 px-8 py-3 rounded-lg font-semibold hover:bg-pink-50 transition-colors duration-300"
            >
              Start Your Project
            </Link>
            <Link
              to="/services"
             className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-pink-500 transition-colors duration-300"

            >
              Explore Solutions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;