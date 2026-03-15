import { motion } from 'motion/react';
import { Github, Linkedin, Instagram, Mail, Phone, MapPin, GraduationCap, Code, Award, User, Briefcase } from 'lucide-react';
import React, { useState } from 'react';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export default function App() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const response = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-zinc-200 z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold text-xl tracking-tight text-indigo-600">Adil Amnas PK</span>
          <div className="hidden md:flex gap-6 text-sm font-medium text-zinc-600">
            <a href="#about" className="hover:text-indigo-600 transition-colors">About</a>
            <a href="#education" className="hover:text-indigo-600 transition-colors">Education</a>
            <a href="#skills" className="hover:text-indigo-600 transition-colors">Skills</a>
            <a href="#contact" className="hover:text-indigo-600 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="max-w-5xl mx-auto px-6 py-20 md:py-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-zinc-900 mb-6">
              Hi, I'm <span className="text-indigo-600">Adil Amnas PK</span>
            </h1>
            <p className="text-xl md:text-2xl text-zinc-600 mb-8 leading-relaxed">
              BSc Artificial Intelligence & Machine Learning Student at Kristu Jayanti University, Bangalore. Passionate about technology, coding, and continuous learning.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-sm">
                Get in touch
              </a>
              <div className="flex items-center gap-4 px-4">
                <a href="https://www.linkedin.com/in/adil-amnas-pk-384a80350" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-indigo-600 transition-colors">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="https://www.instagram.com/_aadil_amnas_" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-indigo-600 transition-colors">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="mailto:adilamnas65@gmail.com" className="text-zinc-500 hover:text-indigo-600 transition-colors">
                  <Mail className="w-6 h-6" />
                </a>
              </div>
            </div>
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className="max-w-5xl mx-auto px-6 py-20 border-t border-zinc-200">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <User className="w-6 h-6 text-indigo-600" />
                <h2 className="text-3xl font-bold tracking-tight">About Me</h2>
              </div>
              <p className="text-zinc-600 leading-relaxed mb-6">
                To obtain a good position in a company where I can use my skills, learn new things, and grow in my career while helping the organization succeed.
              </p>
              <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3 text-zinc-700">
                  <MapPin className="w-4 h-4 text-zinc-400" />
                  <span>Ayyappa Nagar, KR Puram, Bangalore – 560036</span>
                </div>
                <div className="flex items-center gap-3 text-zinc-700">
                  <Phone className="w-4 h-4 text-zinc-400" />
                  <span>9072369440</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100">
              <h3 className="text-lg font-semibold mb-4">Personal Details</h3>
              <dl className="space-y-3 text-sm">
                <div className="grid grid-cols-3 gap-4">
                  <dt className="text-zinc-500">Age</dt>
                  <dd className="col-span-2 font-medium">18</dd>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <dt className="text-zinc-500">Gender</dt>
                  <dd className="col-span-2 font-medium">Male</dd>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <dt className="text-zinc-500">Nationality</dt>
                  <dd className="col-span-2 font-medium">Indian</dd>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <dt className="text-zinc-500">Father's Name</dt>
                  <dd className="col-span-2 font-medium">Amir KP</dd>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <dt className="text-zinc-500">Mother's Name</dt>
                  <dd className="col-span-2 font-medium">Rubeena PK</dd>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <dt className="text-zinc-500">Languages</dt>
                  <dd className="col-span-2 font-medium">English, Malayalam, Hindi, Kannada</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Education & Certifications */}
        <section id="education" className="max-w-5xl mx-auto px-6 py-20 border-t border-zinc-200">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <GraduationCap className="w-6 h-6 text-indigo-600" />
                <h2 className="text-3xl font-bold tracking-tight">Education</h2>
              </div>
              <div className="space-y-8">
                <div className="relative pl-6 border-l-2 border-indigo-100">
                  <div className="absolute w-3 h-3 bg-indigo-600 rounded-full -left-[7px] top-1.5 ring-4 ring-white"></div>
                  <h3 className="font-semibold text-lg">BSc Artificial Intelligence & Machine Learning</h3>
                  <p className="text-zinc-600 mt-1">Kristu Jayanti (Deemed to be) University</p>
                  <p className="text-sm text-zinc-500 mt-2">Expected Graduation: 2028</p>
                </div>
                <div className="relative pl-6 border-l-2 border-zinc-100">
                  <div className="absolute w-3 h-3 bg-zinc-300 rounded-full -left-[7px] top-1.5 ring-4 ring-white"></div>
                  <h3 className="font-semibold text-lg">2nd PUC</h3>
                  <p className="text-zinc-600 mt-1">St Josephs Pre University College</p>
                  <p className="text-sm font-medium text-indigo-600 mt-2">Score: 75%</p>
                </div>
                <div className="relative pl-6 border-l-2 border-zinc-100">
                  <div className="absolute w-3 h-3 bg-zinc-300 rounded-full -left-[7px] top-1.5 ring-4 ring-white"></div>
                  <h3 className="font-semibold text-lg">10th Grade</h3>
                  <p className="text-zinc-600 mt-1">Jubilee School</p>
                  <p className="text-sm font-medium text-indigo-600 mt-2">Score: 92%</p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-8">
                <Award className="w-6 h-6 text-indigo-600" />
                <h2 className="text-3xl font-bold tracking-tight">Certifications</h2>
              </div>
              <ul className="space-y-4">
                {[
                  "NASSCOM Digital Engineering – Gold Certificate",
                  "Infosys Certification in HTML5, CSS3 and JavaScript",
                  "GitHub Certification",
                  "Node.js Certification",
                  "Artificial Intelligence Certifications – IBM SkillsBuild"
                ].map((cert, i) => (
                  <li key={i} className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm border border-zinc-100">
                    <Award className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                    <span className="text-zinc-800 font-medium">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Skills & Interests */}
        <section id="skills" className="max-w-5xl mx-auto px-6 py-20 border-t border-zinc-200">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <Code className="w-6 h-6 text-indigo-600" />
                <h2 className="text-3xl font-bold tracking-tight">Skills</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {["HTML5", "CSS3", "JavaScript", "Node.js", "GitHub", "Coding", "Basic Computer Knowledge", "Good Communication Skills", "Teamwork"].map((skill, i) => (
                  <span key={i} className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium border border-indigo-100">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-8">
                <Briefcase className="w-6 h-6 text-indigo-600" />
                <h2 className="text-3xl font-bold tracking-tight">Hobbies & Interests</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Learning new technologies", "Watching educational videos", "Traveling", "Playing sports", "Videography"].map((hobby, i) => (
                  <span key={i} className="px-4 py-2 bg-white text-zinc-700 rounded-full text-sm font-medium border border-zinc-200 shadow-sm">
                    {hobby}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section id="contact" className="max-w-3xl mx-auto px-6 py-20 border-t border-zinc-200">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Get In Touch</h2>
            <p className="text-zinc-600">Have a question or want to work together? Leave a message below.</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-zinc-700 mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-zinc-700 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="mb-6">
              <label htmlFor="message" className="block text-sm font-medium text-zinc-700 mb-2">Message</label>
              <textarea
                id="message"
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-2 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none"
                placeholder="Your message here..."
              ></textarea>
            </div>
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full py-3 px-4 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'success' && (
              <p className="mt-4 text-sm text-emerald-600 text-center font-medium">Message sent successfully!</p>
            )}
            {status === 'error' && (
              <p className="mt-4 text-sm text-red-600 text-center font-medium">Failed to send message. Please try again.</p>
            )}
          </form>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-zinc-200 py-8">
        <div className="max-w-5xl mx-auto px-6 text-center text-sm text-zinc-500">
          <p>Declaration: I hereby declare that the above information is true and correct to the best of my knowledge.</p>
          <p className="mt-4">© {new Date().getFullYear()} Adil Amnas PK. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

