import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MessageSquare, MapPin, Send, MessageCircle } from 'lucide-react';
import axios from 'axios';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ loading: false, success: false, error: null });
  const [showAlert, setShowAlert] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: null });

    try {
      await axios.post('https://bilal-shezad-portfolio-backend.vercel.app/api/contact', formData);
      setStatus({ loading: false, success: true, error: null });
      setFormData({ name: '', email: '', message: '' });
      setShowSuccess(true);

      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    } catch (err) {
      setStatus({ loading: false, success: false, error: 'Failed to send message. Please try again.' });
    }
  };

  const openWhatsApp = () => {
    if (!formData.name || !formData.message) {
      setShowAlert(true);
      return;
    }

    const whatsappUrl = `https://wa.me/923362915232?text=${encodeURIComponent(
      `Name: ${formData.name}\nMessage: ${formData.message}`
    )}`;

    window.open(whatsappUrl, '_blank');
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="py-20 lg:py-32"
    >
      {/* Custom Animated Alert Modal */}
      <motion.div className="relative">
        <AnimatePresence>
          {showAlert && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="glass p-8 rounded-3xl border border-white/20 shadow-2xl max-w-sm w-full text-center"
              >
                <div className="w-20 h-20 bg-blue-600/10 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MessageSquare size={40} className="animate-pulse" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Wait a moment!</h3>
                <p className="text-zinc-600 dark:text-zinc-400 mb-8">
                  Pehle apna <span className="font-bold text-blue-600">Name</span> aur <span className="font-bold text-blue-600">Message</span> toh likhlein!
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowAlert(false)}
                  className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-500/25 transition-all"
                >
                  Theek hai, Samajh Gaya!
                </motion.button>
              </motion.div>
            </div>
          )}

          {showSuccess && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.5, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.5, y: 50 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="glass p-8 rounded-3xl border border-green-500/30 shadow-2xl max-w-sm w-full text-center bg-white/5 dark:bg-zinc-900/50 backdrop-blur-lg"
              >
                <div className="w-24 h-24 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2
                    }}
                  >
                    <Mail size={40} className="text-green-500" />
                  </motion.div>
                  <motion.div
                    initial={{ x: -20, y: 20, opacity: 0 }}
                    animate={{ x: 20, y: -20, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8, type: "spring" }}
                    className="absolute top-0 right-0 text-green-400"
                  >
                    <Send size={24} />
                  </motion.div>
                </div>
                <h3 className="text-3xl font-bold mb-3 text-green-500 tracking-tight">Success!</h3>
                <p className="text-zinc-600 dark:text-zinc-300 md:text-lg mb-8 font-medium">
                  Gmail sent successfully!
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowSuccess(false)}
                  className="w-full py-4 bg-green-500 text-white rounded-2xl font-bold shadow-lg shadow-green-500/30 transition-all hover:bg-green-600"
                >
                  Awesome!
                </motion.button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </motion.div>
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tighter">
              Let's <span className="text-blue-600">Connect.</span>
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 mb-12 text-lg">
              Have a project in mind or just want to say hi? Feel free to reach out!
            </p>

            <div className="space-y-8">
              {[
                { icon: <Mail />, title: "Email Me", detail: "bilalshezad000@gmail.com" },
                { icon: <MessageSquare />, title: "Chat on WhatsApp", detail: "+92 336 2915232", clickable: true },
                { icon: <MapPin />, title: "Location", detail: "Karachi, Pakistan" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="flex items-center space-x-6 p-6 glass rounded-3xl border border-zinc-100 dark:border-zinc-900 hover:border-blue-500/30 transition-all duration-300 group cursor-default"
                >
                  <div className="p-4 bg-blue-600 text-white rounded-2xl group-hover:rotate-12 transition-transform duration-300">{item.icon}</div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-1">{item.title}</h4>
                    <p className={`text-xl font-bold transition-colors ${item.clickable ? 'cursor-pointer hover:text-blue-600' : ''}`} onClick={item.clickable ? openWhatsApp : undefined}>{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={{ y: -5 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-12 rounded-3xl border border-zinc-100 dark:border-zinc-900 shadow-2xl transition-all duration-300 hover:shadow-blue-500/10 hover:border-blue-500/20"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-500 pl-2">Full Name</label>
                <motion.input
                  whileFocus={{ scale: 1.01 }}
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none transition-all hover:border-blue-500/30"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-500 pl-2">Email Address</label>
                <motion.input
                  whileFocus={{ scale: 1.01 }}
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none transition-all hover:border-blue-500/30"
                  placeholder="john@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-500 pl-2">Message</label>
                <motion.textarea
                  whileFocus={{ scale: 1.01 }}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-6 py-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none transition-all hover:border-blue-500/30"
                  placeholder="Describe your project..."
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={status.loading}
                className="w-full py-5 bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-blue-700 shadow-lg hover:shadow-blue-500/25 transition-all"
              >
                {status.loading ? 'Sending...' : (
                  <>
                    <span>Send Message</span>
                    <Send size={18} />
                  </>
                )}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={openWhatsApp}
                className="w-full py-5 border-2 border-green-500 text-green-500 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-green-500 hover:text-white shadow-lg hover:shadow-green-500/10 transition-all"
              >
                <span>Chat on WhatsApp</span>
                <MessageCircle size={18} />
              </motion.button>

              {status.success && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-green-500 text-center font-bold">
                  Message sent successfully!
                </motion.p>
              )}
              {status.error && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-center font-bold">
                  {status.error}
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
