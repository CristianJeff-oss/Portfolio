import React from 'react';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { MapPin, FileText, Mail, Info, BriefcaseBusiness, Folder, Cpu, Scroll, Target, Link, Phone, Smartphone,Heart, MessageCircle} from 'lucide-react';
import profileImg from './assets/profile.png';
import htmlcert from './assets/htmlcert.png';
import uiuxcert from './assets/uiuxcert.png';
import javacert from './assets/javacert.png';
import networkcert from './assets/networkcert.png';
import resumePdf from './assets/resume cristian.pdf';

const Portfolio = () => {
  return (
    <>
      <div className="lg:px-10 min-h-screen from-gray-50 to-gray-100">
        <div className="mt-15 mx-5 lg:mx-10 flex flex-col lg:flex-row gap-10">

          {/* Profile */}
          <div className="flex-1 space-y-6">
            {/* Profile Row */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <img
                src={profileImg}
                className="w-40 h-40 md:w-48 md:h-48 object-cover shadow-2xl"
                alt="Profile"
              />
              <div className="flex-1 text-center sm:text-left w-full">
                <h2 className="my-4 pl-3 text-3xl font-serif tracking-wider font-extrabold text-gray-800">
                  Cristian Jeff M. Ludivese
                </h2>

                {/* Location */}
                <p className="pl-3 flex items-center justify-center sm:justify-start text-sm font-serif text-gray-500 mb-1 gap-1">
                  <MapPin size={16} className="text-gray-600" />
                  Pakna-An, Mandaue City, Cebu 6014
                </p>

                <p className="pl-3 text-base font-serif font-semibold mb-4 text-gray-700">
                  BSIT Student / Aspiring Front-End Developer
                </p>

                {/* Buttons */}
                <div className="pl-3 flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <a href={resumePdf}
                  target="_blank"
                  rel="noopener noreffer">
                  <button className="flex items-center justify-center gap-2 bg-gray-700 text-white px-6 py-3 rounded-xl text-sm font-medium shadow-lg hover:bg-blue-700 transition transform hover:-translate-y-0.5 hover:scale-105">
                    <FileText size={16} />
                    View Resume
                  </button>
                  </a>
                  <button className="flex items-center justify-center gap-2 bg-gray-300 text-gray-900 px-6 py-3 rounded-xl text-sm font-medium shadow hover:bg-gray-400 transition transform hover:-translate-y-0.5 hover:scale-105">
                    <Mail size={16} />
                    Send Email
                  </button>
                </div>
              </div>
            </div>

            {/* About Card */}
            <div className="my-14 bg-white p-6 md:p-8 rounded-3xl shadow-2xl border-l-4 border-gray-400">
              <h2 className="font-bold font-serif tracking-wide text-lg mb-3 flex items-center gap-2 text-gray-700">
                <Info size={18} /> About
              </h2>
              <p className="font-serif text-sm leading-relaxed text-gray-700">
                Hi! I'm a Bachelor of Science in Information Technology (BSIT) student at Southwestern University,
                with a strong passion for UI/UX design and front-end development. I enjoy creating digital experiences
                that are visually appealing, intuitive, and user-friendly. I'm especially interested in turning ideas
                into interactive interfaces using modern design principles and web technologies. As a student, I
                continuously learn and experiment—whether it's improving user flows, refining layouts, or writing
                clean, responsive code with the help of AI.
              </p>
            </div>
          </div>

          {/* Experience Card */}
<div className="my-14 w-full lg:w-1/3 bg-white p-6 md:p-8 rounded-3xl shadow-2xl border-l-4 border-gray-400">
  <h2 className="font-serif tracking-wider font-bold text-lg mb-6 flex items-center gap-2 text-gray-700">
    <BriefcaseBusiness size={18} /> Experience
  </h2>

  <div className="space-y-6">
    {/* Experience Items */}
    {[
      { year: '2026', items: ['Learning to use Unity (Game Development)', 'Updating my Portfolio (React.js • TailwindCSS)'] },
      { year: '2025', items: ['Built a Joint Group Mobile Application Project (Client Based)', 'Learn React Native'] },
      { year: '2024', items: ['Built a Joint Group Web Project (Rapollo - React.js + TailwindCSS)', 'Learn React.js', 'Built a Mobile App Project', 'Created my first GUI Project (Java)', 'Learn Java'] },
      { year: '2023', items: ['Created my First Static Website (HTML + CSS)', 'Learning Python Basics', 'Started my Journey as a BSIT Student'] },
    ].map(exp => (
      <div key={exp.year} className="flex flex-col sm:flex-row gap-2 sm:gap-4">
        {/* Year Column */}
        <div className="w-16 flex-shrink-0">
          <span className="font-serif font-bold text-gray-800">{exp.year}</span>
        </div>

        {/* Items Column */}
        <div className="flex-1 flex flex-col gap-1">
          {exp.items.map((item, i) => (
            <p key={i} className="text-gray-700 font-serif tracking-wide hover:text-gray-800 text-base transition cursor-default">
              {item}
            </p>
          ))}
        </div>
      </div>
    ))}
  </div>
</div>
        </div>      
      </div>

     {/* Section 2 */}
<section className="bg-gray-200 p-6 md:p-8 rounded-3xl">
  <div className="max-w-7xl mx-auto my-24"> {/* centered container */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16"> {/* increased gap between cards */}

      {/* Recent Projects */}
      <div className="font-serif tracking-wide bg-white p-6 rounded-3xl shadow-2xl hover:shadow-3xl transition">
        <h2 className="font-bold text-lg mb-6 flex items-center gap-2 text-black">
          <Folder size={18} /> Recent Projects
        </h2>
        <div className="space-y-3 text-sm">
          {[
            { title: 'Updated Website Portfolio', year: '2025' },
            { title: 'Upcycled Streetwear (Admin & User Side, Mixed Web & Mobile)', year: '2025' },
            { title: 'Rapollo (Web Base Platform)', year: '2024' },
            { title: 'Amity Medical Clinic (Medical Health Record)', year: '2024' },
            { title: 'Panyapaks Static Website', year: '2023' },
            { title: 'Python Quiz Game', year: '2023' },
          ].map((project, i) => (
            <div key={i} className="flex justify-between items-center hover:bg-gray-100 px-2 py-1 rounded transition">
              <span className="text-gray-700">{project.title}</span>
              <span className="font-extrabold text-gray-800 text-xs sm:whitespace-nowrap">{project.year}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="font-serif tracking-wide bg-white p-6 rounded-3xl shadow-2xl hover:shadow-3xl transition">
        <h2 className="font-bold text-lg mb-6 flex items-center gap-2 text-black">
          <Cpu size={18} /> Tech Stack
        </h2>
        {[
          { title: 'Front End', tech: ['HTML', 'CSS', 'JavaScript', 'React.js', 'React Native'] },
          { title: 'Back End & Mobile', tech: ['Python', 'MySQL', 'Firebase'] },
          { title: 'Tools & Frameworks', tech: ['Github', 'VSCode', 'Figma', 'Database Tools'] },
          { title: 'Programming Skills', tech: ['UI/UX Design', 'Front-End Dev (Beginner)'] },
        ].map((section, idx) => (
          <div key={idx} className="mb-4">
            <h3 className="text-gray-600 text-sm mb-2">{section.title}</h3>
            <div className="flex flex-wrap gap-2">
              {section.tech.map((t, i) => (
                <span key={i} className="bg-gray-800 text-white px-3 py-1 rounded-xl text-xs hover:bg-gray-600 transition">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

    </div>
  </div>
</section>



      {/* Section 3 */}
      <section className=" p-6 md:p-8 bg-gray-50">
        <div className="max-w-7xl mx-auto space-y-6">

          {/* Certifications */}
          <h2 className="font-bold font-serif tracking-wider text-lg mb-4 flex items-center gap-2 text-black">
            <Scroll size={18}/> Certifications
          </h2>
          <div className="overflow-hidden relative">
            <style>
              {`
                @keyframes slideLeft {
                  0% {
                    transform: translateX(0);
                  }
                  100% {
                    transform: translateX(-50%);
                  }
                }
                .animate-slide {
                  animation: slideLeft 20s linear infinite;
                }
                .animate-slide:hover {
                  animation-play-state: paused;
                }
              `}
            </style>
            <div className="flex gap-6 animate-slide">
              {/* Duplicate the certificates array twice for seamless loop */}
              {[
                { img: htmlcert, alt: 'HTML Certification' },
                { img: javacert, alt: 'Java Certification' },
                { img: uiuxcert, alt: 'UI/UX Certification' },
                { img: networkcert, alt: 'Network Specialist Certification' },
              ].concat([
                { img: htmlcert, alt: 'HTML Certification' },
                { img: javacert, alt: 'Java Certification' },
                { img: uiuxcert, alt: 'UI/UX Certification' },
                { img: networkcert, alt: 'Network Specialist Certification' },
              ]).map((cert, index) => (
                <div key={index} className=" p-3 shadow-lg hover:shadow-2xl transition flex-shrink-0 w-80">
                  <img
                    src={cert.img}
                    alt={cert.alt}
                    className=" w-full hover:scale-105 transition"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="mt-16 mb-5 bg-gray-200 p-6 md:p-8 rounded-3xl shadow-2xl">
            <div className="font-serif tracking-wider grid grid-cols-1 md:grid-cols-3 gap-6">

              {/* Goal */}
              <div>
                <h2 className="mt-5 font-bold text-lg mb-4 flex items-center gap-2 text-black">
                  <Target size={18}/> Goal
                </h2>
                <div className="bg-gray-700 text-white p-6 rounded-2xl text-sm leading-relaxed hover:bg-gray-950 transition">
                  My goal is to grow as a developer and designer by building real-world projects, collaborating with others, and staying curious about emerging trends in technology and design.
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h2 className="mt-5 font-bold text-lg mb-4 flex items-center gap-2 text-black">
                  <Link size={18} /> Social Links
                </h2>
                <div className="mt-4 bg-gray-700 text-white p-6 rounded-2xl space-y-3 text-sm hover:bg-gray-950 transition">
                  <div className="flex items-center gap-2 break-all hover:underline">
                    <Link size={16} />
                    <a href="https://www.linkedin.com/in/cristian-jeff-ludivese-00278a314/" target="_blank">
                      linkedin.com/in/cristian-jeff-ludivese
                    </a>
                  </div>
                  <div className="flex items-center gap-2 break-all hover:underline">
                    <Link size={16} />
                    <a href="https://github.com/LudiveseCristian" target="_blank">
                      github.com/LudiveseCristian
                    </a>
                  </div>
                  <div className="mb-2 flex items-center gap-2">
                    <Heart size={16} />
                    <span>crist1an_jep</span>
                  </div>
                </div>
              </div>

              {/* Contact */}
              <div>
                <h2 className="mt-5 font-bold text-lg mb-4 flex items-center gap-2 text-black">
                  <Phone size={18} /> Contact
                </h2>
                <div className="bg-gray-700 text-white p-6 rounded-2xl space-y-3 text-sm hover:bg-gray-950 transition">
                  <div className="flex items-center gap-2 break-all">
                    <span><Mail size={18}/></span>
                    <span>cristianjepludivese@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span><Smartphone size={18}/></span>
                    <span>0997 875 1242</span>
                  </div>
                  <div className="mb-2 flex items-center gap-2">
                    <span><MessageCircle size={18}/></span>
                    <span>Cristian Jeff</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
                  {/* Copyright Footer */}
            <div className="font-serif font-bold tracking-wide text-center text-sm text-black py-4">
              © 2025 C.J Ludivese
            </div>
    </>
  );
};

export default Portfolio;