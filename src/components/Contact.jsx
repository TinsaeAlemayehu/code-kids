import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLang } from '../context/LanguageContext';
import { MessageCircle, Instagram, Mail, Send, CheckCircle, ShieldCheck } from 'lucide-react';

export default function Contact() {
  const { t, lang, isAr } = useLang();
  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    childAge: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.parentName) newErrors.parentName = true;
    if (!formData.childName) newErrors.childName = true;
    if (!formData.phone) newErrors.phone = true;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const msg = lang === 'ar'
      ? `مرحبًا، أودّ حجز درس تجريبي مجاني. اسمي: ${formData.parentName}، طفلي: ${formData.childName}، العمر: ${formData.childAge}. الهاتف: ${formData.phone}. الرسالة: ${formData.message}`
      : `Hi, I'd like to book a free trial class. My name: ${formData.parentName}, Child: ${formData.childName}, Age: ${formData.childAge}. Phone: ${formData.phone}. Message: ${formData.message}`;
    
    window.open(`https://wa.me/971500000000?text=${encodeURIComponent(msg)}`, '_blank');
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section className="py-24 bg-dark relative" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Form */}
          <motion.div
            initial={{ opacity: 0, x: isAr ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass p-8 sm:p-12 rounded-[3rem] relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-text-muted mb-2 ml-1 rtl:mr-1 rtl:ml-0">{t.contact.form.parentName}</label>
                        <input
                          type="text"
                          name="parentName"
                          value={formData.parentName}
                          onChange={handleChange}
                          className={`w-full bg-white/5 border ${errors.parentName ? 'border-accent-red' : 'border-white/10'} rounded-2xl px-6 py-4 text-text focus:outline-none focus:border-primary-light transition-all`}
                          placeholder="e.g. Ahmed Al-Mansoori"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-text-muted mb-2 ml-1 rtl:mr-1 rtl:ml-0">{t.contact.form.childName}</label>
                        <input
                          type="text"
                          name="childName"
                          value={formData.childName}
                          onChange={handleChange}
                          className={`w-full bg-white/5 border ${errors.childName ? 'border-accent-red' : 'border-white/10'} rounded-2xl px-6 py-4 text-text focus:outline-none focus:border-primary-light transition-all`}
                          placeholder="e.g. Omar"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-text-muted mb-2 ml-1 rtl:mr-1 rtl:ml-0">{t.contact.form.childAge}</label>
                        <input
                          type="text"
                          name="childAge"
                          value={formData.childAge}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-text focus:outline-none focus:border-primary-light transition-all"
                          placeholder="e.g. 11"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-text-muted mb-2 ml-1 rtl:mr-1 rtl:ml-0">{t.contact.form.phone}</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className={`w-full bg-white/5 border ${errors.phone ? 'border-accent-red' : 'border-white/10'} rounded-2xl px-6 py-4 text-text focus:outline-none focus:border-primary-light transition-all`}
                          placeholder="+971 5X XXX XXXX"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-text-muted mb-2 ml-1 rtl:mr-1 rtl:ml-0">{t.contact.form.email}</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-text focus:outline-none focus:border-primary-light transition-all"
                        placeholder="ahmed@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-text-muted mb-2 ml-1 rtl:mr-1 rtl:ml-0">{t.contact.form.message}</label>
                      <textarea
                        name="message"
                        rows="4"
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-text focus:outline-none focus:border-primary-light transition-all resize-none"
                        placeholder="..."
                      ></textarea>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full bg-gradient-purple py-5 rounded-2xl text-lg font-black text-white shadow-xl shadow-primary/30 flex items-center justify-center"
                    >
                      <Send className="mr-3 rtl:ml-3 rtl:mr-0" size={20} />
                      {t.contact.form.submit}
                    </motion.button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex flex-col items-center justify-center py-20 text-center"
                  >
                    <div className="w-24 h-24 bg-accent-green/20 rounded-full flex items-center justify-center mb-8">
                      <CheckCircle className="text-accent-green" size={60} />
                    </div>
                    <h3 className="text-3xl font-black text-text mb-4">Request Sent!</h3>
                    <p className="text-text-muted text-lg">We've opened WhatsApp to complete your booking. See you soon!</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Right: Info */}
          <motion.div
            initial={{ opacity: 0, x: isAr ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <span className="text-primary-light font-black uppercase tracking-[0.2em] text-sm">
              {t.contact.label}
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-text mt-4 mb-8 leading-tight">
              {t.contact.title}
            </h2>
            <p className="text-text-muted text-lg mb-12 leading-relaxed">
              Have a question about our curriculum or schedule? Our team is ready to help you choose the best path for your child, anywhere in the UAE.
            </p>

            <div className="space-y-6 mb-12">
              {[
                { icon: <MessageCircle className="text-accent-green" />, label: t.contact.methods.whatsapp, val: "+971 50 000 0000", color: "bg-accent-green/10" },
                { icon: <Instagram className="text-pink-500" />, label: t.contact.methods.instagram, val: "@codekidsuae", color: "bg-pink-500/10" },
                { icon: <Mail className="text-primary-light" />, label: t.contact.methods.email, val: "hello@codekidsuae.com", color: "bg-primary/10" },
              ].map((method, i) => (
                <div key={i} className="flex items-center p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all cursor-pointer group">
                  <div className={`w-14 h-14 rounded-2xl ${method.color} flex items-center justify-center mr-6 rtl:ml-6 rtl:mr-0 group-hover:scale-110 transition-transform`}>
                    {method.icon}
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-widest text-text-muted mb-1">{method.label}</h4>
                    <p className="text-lg font-bold text-text">{method.val}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-8 rounded-3xl bg-accent-green/5 border border-accent-green/20 flex items-start">
              <ShieldCheck className="text-accent-green mr-4 rtl:ml-4 rtl:mr-0 shrink-0 mt-1" size={24} />
              <p className="text-accent-green font-medium leading-relaxed">
                Your privacy is important to us. We only use your details to contact you about your trial class request.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
