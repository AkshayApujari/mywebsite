import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  return (
  <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Navigation */}
  <nav className="flex justify-between items-center px-8 py-6 bg-white shadow-md sticky top-0 z-50">
        <div className="text-2xl font-bold tracking-tight">KadappaSavalagi</div>
        <div className="space-x-6">
          <a href="#about" className="hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="About section">About</a>
          <a href="#experience" className="hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="Experience section">Experience</a>
          <a href="#projects" className="hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="Projects section">Projects</a>
          <a href="#arsenal" className="hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="Technical Arsenal section">Technical Arsenal</a>
          <a href="#achievements" className="hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="Achievements section">Achievements</a>
          <a href="#contact" className="hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="Contact section">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
  <section className="flex flex-col items-center justify-center py-24 bg-gradient-to-b from-blue-100 to-white border-b border-gray-200" id="hero">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">KadappaSavalagi</h1>
        <p className="text-lg md:text-2xl max-w-xl text-center mb-6">Software Developer<br/>Crafting innovative digital experiences with cutting-edge technology. Passionate about solving complex problems through elegant code.</p>
  <a href="#projects" className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition" aria-label="View Projects">View Projects</a>
      </section>

      {/* About Me Section */}
  <section className="max-w-3xl mx-auto py-16 px-4 bg-white rounded-lg shadow mt-12 mb-12" id="about">
        <h2 className="text-3xl font-bold mb-4">About Me</h2>
        <p className="text-lg mb-4">I'm a passionate software developer pursuing Computer Science Engineering at KLE Technological University. With a strong foundation in full-stack development and competitive programming, I love turning complex problems into elegant solutions.</p>
        <p className="text-lg">My journey includes impactful internships at Infosys and SkillFlash, where I've built scalable applications and improved system efficiency through innovative approaches.</p>
      </section>

        {/* Experience Section */}
  <section className="max-w-3xl mx-auto py-16 px-4 bg-white rounded-lg shadow mb-12" id="experience">
          <h2 className="text-3xl font-bold mb-4">Experience</h2>
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-semibold mb-2">Infosys <span className="text-sm font-normal">(Project Intern)</span></h3>
              <p className="text-gray-700 mb-2">Mar 2025 - Present | Remote</p>
              <ul className="list-disc pl-5 text-gray-800">
                <li>Developed role-based training platform using MERN stack</li>
                <li>Implemented JWT authentication with 75% conflict reduction</li>
                <li>Built real-time updates with Socket.io integration</li>
                <li>Modularized API endpoints for enhanced scalability</li>
              </ul>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-semibold mb-2">SkillFlash <span className="text-sm font-normal">(Technical Intern)</span></h3>
              <p className="text-gray-700 mb-2">Nov 2024 - Feb 2025 | Remote</p>
              <ul className="list-disc pl-5 text-gray-800">
                <li>Built full-featured freelancing platform with MERN stack</li>
                <li>Boosted user engagement by 30% with JWT authentication</li>
                <li>Automated email notifications reducing support workload</li>
                <li>Implemented secure messaging and project management</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Projects Section */}
  <section className="max-w-5xl mx-auto py-16 px-4 bg-white rounded-lg shadow mb-12" id="projects">
          <h2 className="text-3xl font-bold mb-8">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow p-6 flex flex-col">
              <h3 className="text-xl font-semibold mb-2">Usera</h3>
              <p className="mb-2">Authentication-as-a-Service Platform</p>
              <p className="text-gray-700 mb-2">May 2025</p>
              <p className="mb-4">Secure OAuth2.0 & OpenID Connect platform with JWT flows, PKCE support, and MFA integration.</p>
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">OAuth2.0</span>
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">OpenID Connect</span>
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">JWT</span>
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">PKCE</span>
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">MFA</span>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6 flex flex-col">
              <h3 className="text-xl font-semibold mb-2">SkillFlash</h3>
              <p className="mb-2">Freelancing Platform</p>
              <p className="text-gray-700 mb-2">Nov 2024</p>
              <p className="mb-4">Full-stack platform with real-time chat, project bidding, and analytics dashboard.</p>
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">MERN</span>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Socket.io</span>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Chart.js</span>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">JWT</span>
              </div>
              <div className="flex gap-2 mt-auto">
                <a href="https://github.com/savalagikadappa/skillFlash" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="SkillFlash Code">Code</a>
                <a href="https://skillflash.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="SkillFlash Live">Live</a>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6 flex flex-col">
              <h3 className="text-xl font-semibold mb-2">WIDS 2025</h3>
              <p className="mb-2">Conference Website</p>
              <p className="mb-4">ReactJS project for Women in Data Science conference with modern UI/UX.</p>
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs">ReactJS</span>
                <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs">Modern UI</span>
              </div>
              <div className="flex gap-2 mt-auto">
                <a href="https://github.com/savalagikadappa/wids-2025" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="WIDS 2025 Code">Code</a>
                <a href="https://wids.kletech.ac.in/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="WIDS 2025 Live">Live</a>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6 flex flex-col">
              <h3 className="text-xl font-semibold mb-2">AI Weed Detection</h3>
              <p className="mb-2">Computer Vision System</p>
              <p className="mb-4">YOLO11-powered system for cotton crop weed detection with advanced NMS algorithms.</p>
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">Python</span>
                <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">YOLO11</span>
                <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">OpenCV</span>
              </div>
              <div className="flex gap-2 mt-auto">
                <a href="https://github.com/savalagikadappa/weed-detection-using-YOLO11" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="Weed Detection Code">Code</a>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6 flex flex-col">
              <h3 className="text-xl font-semibold mb-2">Video Chat</h3>
              <p className="mb-2">Real-time Communication</p>
              <p className="mb-4">WebRTC-powered video chat with Socket.io for seamless real-time communication.</p>
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="bg-pink-100 text-pink-800 px-2 py-1 rounded text-xs">ReactJS</span>
                <span className="bg-pink-100 text-pink-800 px-2 py-1 rounded text-xs">WebRTC</span>
                <span className="bg-pink-100 text-pink-800 px-2 py-1 rounded text-xs">Socket.IO</span>
              </div>
              <div className="flex gap-2 mt-auto">
                <a href="https://github.com/savalagikadappa/videochat" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="Video Chat Code">Code</a>
                <a href="https://videochatbyks.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="Video Chat Live">Live</a>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6 flex flex-col">
              <h3 className="text-xl font-semibold mb-2">Quiz App</h3>
              <p className="mb-2">Interactive Learning</p>
              <p className="mb-4">Dynamic quiz application with interactive UI and real-time scoring system.</p>
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded text-xs">JavaScript</span>
                <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded text-xs">HTML5</span>
                <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded text-xs">CSS3</span>
              </div>
              <div className="flex gap-2 mt-auto">
                <a href="https://github.com/savalagikadappa/QUIZ-application" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="Quiz App Code">Code</a>
                <a href="https://kadappaquiz.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="Quiz App Live">Live</a>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Arsenal Section */}
  <section className="max-w-4xl mx-auto py-16 px-4 bg-white rounded-lg shadow mb-12" id="arsenal">
          <h2 className="text-3xl font-bold mb-8">Technical Arsenal</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-2">Programming Languages</h3>
              <div className="flex flex-wrap gap-2">
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">JavaScript</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">Python</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">C++</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">HTML/CSS</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">SQL</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">C</span>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Frameworks & Libraries</h3>
              <div className="flex flex-wrap gap-2">
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">React.js</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">Node.js</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">Express.js</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">MongoDB</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">Tailwind</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">Socket.io</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">MySQL</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">Bootstrap</span>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Tools & Technologies</h3>
              <div className="flex flex-wrap gap-2">
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">Git</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">GitHub</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">AWS</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">Docker</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">Linux</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">Vercel</span>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Core Concepts</h3>
              <div className="flex flex-wrap gap-2">
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">Data Structures & Algorithms</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">OOP</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">Database Management</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">Computer Networks</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">Operating Systems</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">REST APIs</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">System Design</span>
                <span className="bg-gray-200 px-2 py-1 rounded text-sm">Problem Solving</span>
              </div>
            </div>
          </div>
          <div className="mt-8">
            <h3 className="text-xl font-semibold mb-2">Coding Profiles</h3>
            <div className="flex flex-wrap gap-4">
              <a href="https://leetcode.com/u/kadappasavalagi/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="LeetCode Profile">💻 LeetCode</a>
              <a href="https://codeforces.com/profile/itskadu" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="Codeforces Profile">🏁 Codeforces</a>
              <a href="https://www.codechef.com/users/kadappasavalag" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="CodeChef Profile">👨‍🍳 CodeChef</a>
              <a href="https://auth.geeksforgeeks.org/user/kadappasavalagi" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="GeeksforGeeks Profile">🤓 GeeksforGeeks</a>
              <a href="https://github.com/savalagikadappa" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="GitHub Profile">🐙 GitHub</a>
            </div>
          </div>
        </section>

        {/* Achievements Section */}
  <section className="max-w-3xl mx-auto py-16 px-4 bg-white rounded-lg shadow mb-12" id="achievements">
          <h2 className="text-3xl font-bold mb-8">Achievements</h2>
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-semibold mb-2">🏆 CodeWars Champion</h3>
              <p className="mb-2">2nd Place in Intercollege Coding Competition</p>
              <p className="text-gray-700">2024</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-semibold mb-2">⭐ Codeforces Specialist</h3>
              <p className="mb-2">Max Rating: 1406 | Top 6% in Round 980</p>
              <p className="text-gray-700">2024</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-semibold mb-2">🌟 CodeChef 3-Star</h3>
              <p className="mb-2">Max Rating: 1635 | Consistent Performer</p>
              <p className="text-gray-700">2024</p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
  <section className="max-w-3xl mx-auto py-16 px-4 bg-white rounded-lg shadow mb-12" id="contact">
          <h2 className="text-3xl font-bold mb-8">Let's Connect</h2>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-semibold mb-2">Get In Touch</h3>
            <p className="mb-4">Ready to collaborate on exciting projects or discuss opportunities? I'm always open to connecting with fellow developers and innovators.</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2"><span className="font-semibold">Email:</span> <a href="mailto:kadappasavalagi@gmail.com" className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="Email Kadappa Savalagi">kadappasavalagi@gmail.com</a></div>
              <div className="flex items-center gap-2"><span className="font-semibold">Phone:</span> <span>+91 8660195703</span></div>
              <div className="flex items-center gap-2"><span className="font-semibold">LinkedIn:</span> <a href="https://www.linkedin.com/in/kadappasavalagi" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="LinkedIn Kadappa Savalagi">kadappasavalagi</a></div>
              <div className="flex items-center gap-2"><span className="font-semibold">GitHub:</span> <a href="https://github.com/savalagikadappa" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" aria-label="GitHub Kadappa Savalagi">View GitHub Profile</a></div>
            </div>
            <p className="mt-4">Available for freelance projects and full-time opportunities</p>
          </div>
          <p className="text-center text-gray-500 mt-8">© 2025 Kadappa Savalagi</p>
        </section>
    </div>
  );
}

export default App
