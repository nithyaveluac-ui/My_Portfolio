import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [certModalOpen, setCertModalOpen] = useState(false)
  const [selectedCert, setSelectedCert] = useState(null)
  const [formStatus, setFormStatus] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [currentTextIndex, setCurrentTextIndex] = useState(0)

  // Rotating headline texts
  const rotatingTexts = [
    'Building secure solutions.',
    'Certified Ethical Hacker.',
    'Learning Cloud Technology.',
    'Solving Problems with Code.'
  ]

  // Rotating text animation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prevIndex) => (prevIndex + 1) % rotatingTexts.length)
    }, 3000) // Change text every 3 seconds

    return () => clearInterval(interval)
  }, [])

  // Projects data
  const projects = [
    {
      id: 1,
      title: 'CyberShield AI',
      category: 'AI • Cybersecurity',
      description: 'AI-driven security alert triage with evidence-grounded recommendations and human review.',
      github: 'https://github.com/nithyaveluac-ui/CyberShield-AI',
      demo: null, // No live demo available
      icon: '🛡️',
      gradient: 'project-img-1'
    },
    {
      id: 2,
      title: 'TRIVAPT',
      category: 'VAPT • Security',
      description: 'Web application vulnerability assessment and reporting with an approval-based scan workflow.',
      demo: 'https://tridentredops.in/', // Official website
      github: null, // No GitHub button for TRIVAPT
      icon: '🔍',
      gradient: 'project-img-2'
    },
    {
      id: 3,
      title: 'AWS Agent Challenges',
      category: 'AWS • Cloud',
      description: 'AWS-focused agent development and cloud technology experiments.',
      github: 'https://github.com/nithyaveluac-ui/AWS-Agent-challenges',
      demo: null, // No live demo available
      icon: '☁️',
      gradient: 'project-img-3'
    },
    {
      id: 4,
      title: 'AI Memory Agent',
      category: 'AI • Development',
      description: 'An AI agent project exploring memory and information retrieval.',
      github: 'https://github.com/nithyaveluac-ui/ai-memory-agent',
      demo: null, // No live demo available
      icon: '🤖',
      gradient: 'project-img-4'
    }
  ]

  // Certifications data - ONLY these 3 certificates
  const certifications = [
    {
      id: 1,
      title: 'Cyber Security Internship Certificate – Trident Redops',
      organization: 'MEISEYON',
      issueDate: 'September 2026',
      credentialId: 'trident-int-2026-062',
      description: 'Successfully completed a four-month Cyber Security Internship at Trident Redops, gaining theoretical and hands-on practical experience in Vulnerability Assessment and related security skills.',
      skills: ['Vulnerability Assessment', 'Penetration Testing', 'Security Analysis'],
      imageUrl: '/certificates/cybersecurity-internship.jpeg',
      credentialUrl: null // No URL provided
    },
    {
      id: 2,
      title: 'Introduction to Cybersecurity',
      organization: 'Cisco Networking Academy',
      issueDate: 'August 2026',
      credentialId: '61ffb3ed-0b35-4c7b-b42b-2d434f6ed6e9',
      skills: ['Cybersecurity Fundamentals', 'Linux', 'Network Security'],
      imageUrl: '/certificates/introduction-to-cybersecurity.jpeg',
      credentialUrl: 'https://www.credly.com/badges/61ffb3ed-0b35-4c7b-b42b-2d434f6ed6e9'
    },
    {
      id: 3,
      title: 'Networking Basics',
      organization: 'Cisco Networking Academy',
      issueDate: 'June 2026',
      credentialId: '26740b43-4750-4e39-add4-52138a4a259b',
      description: 'Networking concepts and fundamentals.',
      skills: ['Network Fundamentals', 'TCP/IP', 'Network Protocols'],
      imageUrl: '/certificates/networking-basics.jpeg',
      credentialUrl: 'https://www.credly.com/badges/26740b43-4750-4e39-add4-52138a4a259b'
    },
    {
      id: 4,
      title: 'AWS Cloud Foundations',
      organization: 'Amazon Web Services (AWS)',
      issueDate: 'November 2026',
      credentialId: 'AWS-CLOUD-FOUNDATIONS-2026',
      description: 'Completed foundational training in AWS cloud computing, covering core AWS services, cloud architecture, and best practices.',
      skills: ['AWS Cloud', 'Cloud Computing', 'Cloud Architecture', 'AWS Services'],
      imageUrl: '/certificates/foundational-cloud.png',
      credentialUrl: null
    }
  ]

  // Achievements data - Keep Kiro University Challenge here (NOT in certifications)
  const achievements = [
    {
      id: 1,
      type: 'achievement',
      title: 'Kiro University Challenge',
      organization: 'Kiro University',
      description: 'Recognized on the leaderboard for outstanding performance in the Kiro University Challenge.',
      icon: '🏆'
    },
    {
      id: 2,
      type: 'achievement',
      title: 'OpenConnect Event',
      organization: 'Professional Networking',
      description: 'Participated in OpenConnect professional networking and development event.',
      icon: '🤝'
    }
  ]

  // Scroll progress tracking
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight - windowHeight
      const scrolled = window.scrollY
      const progress = (scrolled / documentHeight) * 100
      setScrollProgress(progress)

      // Update active section based on scroll position
      const sections = ['home', 'about', 'skills', 'projects', 'achievements', 'contact']
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Reveal on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleNavClick = (e, id) => {
    e.preventDefault()
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setMenuOpen(false)
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setFormStatus('')

    const form = e.target
    const formData = {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value
    }

    // Validate form data
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormStatus('Please fill in all fields.')
      setIsSubmitting(false)
      return
    }

    try {
      // Import EmailJS dynamically
      const emailjs = (await import('@emailjs/browser')).default

      // Send email using EmailJS
      // CONFIGURATION REQUIRED: Replace these values with your EmailJS credentials
      // 1. Sign up at https://www.emailjs.com/
      // 2. Add an email service (Gmail, Outlook, etc.)
      // 3. Create an email template with variables: {{from_name}}, {{from_email}}, {{message}}
      // 4. Get your Public Key from the Account page
      // 5. Replace the values below:
      
      const SERVICE_ID = 'YOUR_SERVICE_ID'  // e.g., 'service_abc123'
      const TEMPLATE_ID = 'YOUR_TEMPLATE_ID'  // e.g., 'template_xyz789'
      const PUBLIC_KEY = 'YOUR_PUBLIC_KEY'  // e.g., 'abcdefghijklmnop'

      // Check if EmailJS is configured
      if (SERVICE_ID === 'YOUR_SERVICE_ID' || TEMPLATE_ID === 'YOUR_TEMPLATE_ID' || PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
        throw new Error('EmailJS not configured. Please set up your EmailJS credentials in App.jsx')
      }

      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: 'nithyavelu45@gmail.com',
          reply_to: formData.email
        },
        PUBLIC_KEY
      )
      
      setFormStatus('Message sent successfully! I\'ll get back to you soon.')
      form.reset()
    } catch (error) {
      console.error('Form submission error:', error)
      
      if (error.message && error.message.includes('not configured')) {
        setFormStatus('Email service not yet configured. Please contact me directly at nithyavelu45@gmail.com')
      } else {
        setFormStatus('Failed to send message. Please email me directly at nithyavelu45@gmail.com')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <div id="scroll-progress" style={{ width: `${scrollProgress}%` }}></div>

      <header className="site-header">
        <a className="brand" href="#home" onClick={(e) => handleNavClick(e, 'home')}>
          NITHYA VELU
        </a>
        <button 
          className={`mobile-toggle ${menuOpen ? 'open' : ''}`}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a 
            href="#home" 
            className={activeSection === 'home' ? 'active' : ''}
            onClick={(e) => handleNavClick(e, 'home')}
          >
            Home
          </a>
          <a 
            href="#about" 
            className={activeSection === 'about' ? 'active' : ''}
            onClick={(e) => handleNavClick(e, 'about')}
          >
            About
          </a>
          <a 
            href="#skills" 
            className={activeSection === 'skills' ? 'active' : ''}
            onClick={(e) => handleNavClick(e, 'skills')}
          >
            Skills
          </a>
          <a 
            href="#projects" 
            className={activeSection === 'projects' ? 'active' : ''}
            onClick={(e) => handleNavClick(e, 'projects')}
          >
            Projects
          </a>
          <a 
            href="#achievements" 
            className={activeSection === 'achievements' ? 'active' : ''}
            onClick={(e) => handleNavClick(e, 'achievements')}
          >
            Achievements
          </a>
          <a 
            href="#contact" 
            className={activeSection === 'contact' ? 'active' : ''}
            onClick={(e) => handleNavClick(e, 'contact')}
          >
            Contact
          </a>
        </nav>
      </header>

      <main id="home">
        {/* HERO SECTION */}
        <section className="hero reveal">
          <div className="hero-copy">
            <p className="eyebrow">Cybersecurity Enthusiast • AI Security • Cloud Technology</p>
            <h1>
              Hi, I'm Nithya.<br />
              <span className="highlight rotating-text" key={currentTextIndex}>
                {rotatingTexts[currentTextIndex]}
              </span>
            </h1>
            <p className="hero-text">
              I am a Computer Science Engineering student interested in cybersecurity, vulnerability assessment, AI-driven security solutions, and cloud technologies. I build practical projects to improve my technical skills and explore real-world security challenges.
            </p>
            <div className="hero-actions">
              <a className="btn primary" href="#projects" onClick={(e) => handleNavClick(e, 'projects')}>
                View Projects
              </a>
              <a className="btn secondary" href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>
                Let's Connect
              </a>
            </div>
            <div className="hero-badges">
              <span>Open to opportunities</span>
              <span>Security focused</span>
              <span>Continuous learner</span>
            </div>
          </div>
          <div className="hero-card">
            <img src="/images/nithya-profile.jpeg" alt="Nithya Velu — profile photograph" />
            <div className="hero-card-meta">
              <span>Available for internships</span>
              <strong>Computer Science Engineering Student</strong>
            </div>
          </div>
        </section>

        {/* STATS GRID */}
        <section className="stats-grid reveal">
          <article>
            <strong>10+</strong>
            <span>Technical skills</span>
          </article>
          <article>
            <strong>3</strong>
            <span>Featured projects</span>
          </article>
          <article>
            <strong>5+</strong>
            <span>Technologies explored</span>
          </article>
          <article>
            <strong>100%</strong>
            <span>Commitment to learning</span>
          </article>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="section reveal">
          <div className="section-heading">
            <p className="eyebrow">About Me</p>
            <h2>Building practical security solutions with curiosity and dedication.</h2>
          </div>
          <div className="about-grid">
            <div className="about-card">
              <p>
                I'm a Computer Science and Engineering student at Karpagam Institute of Technology, passionate about cybersecurity, software development, and cloud technologies.
              </p>
              <p>
                I explore vulnerability assessment, penetration testing, digital forensics, and AI-driven security solutions through hands-on projects and internship experience. I also develop applications using Python, Java, and modern web technologies while expanding my knowledge of AWS cloud services.
              </p>
              <p>
                I'm committed to continuous learning and building practical, secure technology solutions.
              </p>
            </div>
            <div className="about-card">
              <h3>Education & Focus</h3>
              <ul>
                <li>B.E. Computer Science and Engineering — Karpagam Institute of Technology</li>
                <li>Cybersecurity fundamentals, web application security, and ethical hacking</li>
                <li>Vulnerability Assessment and Penetration Testing (VAPT)</li>
                <li>Digital forensics, network security, and security alert triage</li>
                <li>Software development using Python, Java, C, C++, JavaScript, React, and Flask</li>
                <li>AWS cloud technologies, cloud security fundamentals, and DevOps practices</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="section reveal">
          <div className="section-heading">
            <p className="eyebrow">Skills</p>
            <h2>Core capabilities across cybersecurity and development.</h2>
          </div>
          <div className="skills-grid">
            <article className="skill-card">
              <h3>Cybersecurity</h3>
              <div className="chip-list">
                <span>Security Fundamentals</span>
                <span>Vulnerability Assessment & Penetration Testing (VAPT)</span>
                <span>Exploitation Fundamentals</span>
                <span>Network Security</span>
                <span>Web Application Security</span>
                <span>Digital Forensics</span>
                <span>Security Alert Triage</span>
              </div>
            </article>
            <article className="skill-card">
              <h3>Programming & Development</h3>
              <div className="chip-list">
                <span>Python</span>
                <span>Java</span>
                <span>C / C++</span>
                <span>JavaScript</span>
                <span>React.js</span>
                <span>Flask</span>
                <span>Shell Scripting</span>
                <span>Data Structures & Algorithms (DSA)</span>
              </div>
            </article>
            <article className="skill-card">
              <h3>Tools & Technologies</h3>
              <div className="chip-list">
                <span>Kali Linux</span>
                <span>Ubuntu Linux</span>
                <span>Wireshark</span>
                <span>Git & GitHub</span>
                <span>SQLite</span>
                <span>Visual Studio Code</span>
              </div>
            </article>
            <article className="skill-card">
              <h3>Cloud, DevOps & AI</h3>
              <div className="chip-list">
                <span>Amazon Web Services (AWS)</span>
                <span>Cloud Computing</span>
                <span>Cloud Security</span>
                <span>DevOps Fundamentals</span>
                <span>Strands Agents</span>
                <span>AI-driven Security Alert Triage</span>
              </div>
            </article>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="section reveal">
          <div className="section-heading">
            <p className="eyebrow">Projects</p>
            <h2>My Projects</h2>
            <p className="subtitle-text">Explore some of my key projects in cybersecurity, development and cloud.</p>
          </div>
          <div className="projects-grid-new">
            {projects.map((project) => (
              <article key={project.id} className="project-card-new">
                <div className="project-card-inner">
                  <div className={`project-icon-container ${project.gradient}`}>
                    <span className="project-icon-large">{project.icon}</span>
                  </div>
                  <div className="project-info">
                    <h3 className="project-title">{project.title}</h3>
                    <span className="project-category">{project.category}</span>
                    <p className="project-desc">{project.description}</p>
                    <div className="project-buttons">
                      {project.demo && (
                        <a 
                          href={project.demo} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="btn-project btn-view"
                        >
                          View Project
                        </a>
                      )}
                      {project.github && (
                        <a 
                          href={project.github} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="btn-project btn-github"
                        >
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="view-all-container">
            <a 
              href="https://github.com/nithyaveluac-ui" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-view-all"
            >
              View All Projects
            </a>
          </div>
        </section>

        {/* CERTIFICATIONS SECTION */}
        <section id="certifications" className="section reveal">
          <div className="section-heading">
            <p className="eyebrow">Certifications</p>
            <h2>Professional certifications and completed training programs.</h2>
          </div>
          <div className="certifications-grid">
            {certifications.map((cert) => (
              <article key={cert.id} className="certification-card">
                <div 
                  className="cert-image-container"
                  onClick={() => {
                    setSelectedCert(cert)
                    setCertModalOpen(true)
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      setSelectedCert(cert)
                      setCertModalOpen(true)
                    }
                  }}
                >
                  <img src={cert.imageUrl} alt={cert.title} />
                  <div className="cert-overlay">
                    <span>🔍 Click to enlarge</span>
                  </div>
                </div>
                <div className="cert-details">
                  <h3>{cert.title}</h3>
                  <p className="cert-org">{cert.organization}</p>
                  <div className="cert-meta">
                    <div className="cert-meta-item">
                      <span className="meta-icon">📅</span>
                      <span>Issued: {cert.issueDate}</span>
                    </div>
                    <div className="cert-meta-item">
                      <span className="meta-icon">📄</span>
                      <span className="credential-id">ID: {cert.credentialId}</span>
                    </div>
                  </div>
                  {cert.description && (
                    <p className="cert-description">{cert.description}</p>
                  )}
                  {cert.skills && (
                    <div className="cert-skills">
                      {cert.skills.map((skill, idx) => (
                        <span key={idx} className="skill-badge">{skill}</span>
                      ))}
                    </div>
                  )}
                  {cert.credentialUrl && (
                    <a 
                      href={cert.credentialUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="btn small secondary cert-link"
                    >
                      View Credential
                      <span className="external-icon">↗</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS SECTION */}
        <section id="achievements" className="section reveal">
          <div className="section-heading">
            <p className="eyebrow">Achievements</p>
            <h2>Milestones reflecting dedication and continuous learning.</h2>
          </div>
          <div className="achievement-grid">
            {achievements.map((achievement) => (
              <article key={achievement.id} className="achievement-card">
                <div className="achievement-icon">{achievement.icon}</div>
                <div className="achievement-content">
                  <h3>{achievement.title}</h3>
                  {achievement.organization && (
                    <p className="achievement-org">{achievement.organization}</p>
                  )}
                  <p className="achievement-description">{achievement.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* LEARNING & DEVELOPMENT SECTION */}
        <section className="section reveal">
          <div className="section-heading">
            <p className="eyebrow">Learning & Development</p>
            <h2>Building expertise in modern security tools and practices.</h2>
          </div>
          
          {/* CEH Learning Card */}
          <div className="learning-featured">
            <article className="learning-card-featured">
              <div className="learning-status">
                <span className="status-badge">Currently Learning</span>
              </div>
              <div className="learning-icon">🎓</div>
              <h3 className="learning-title">
                <span className="highlight-text">CEH Candidate</span> | Cybersecurity Enthusiast
              </h3>
              <p className="learning-subtitle">
                Currently Pursuing Certified Ethical Hacker (CEH) Training under EC-Council.
              </p>
              <p className="learning-description">
                Currently developing my knowledge and practical skills in Cybersecurity through CEH training conducted under EC-Council. Exploring networking, ethical hacking, and information security concepts while continuously improving my technical and problem-solving abilities.
              </p>
              <div className="learning-topics">
                <h4>Areas of Learning</h4>
                <div className="learning-topics-grid">
                  <div className="learning-topic">
                    <span className="topic-icon">🌐</span>
                    <span>Computer Networking</span>
                  </div>
                  <div className="learning-topic">
                    <span className="topic-icon">🔒</span>
                    <span>Network Security</span>
                  </div>
                  <div className="learning-topic">
                    <span className="topic-icon">⚡</span>
                    <span>Ethical Hacking Fundamentals</span>
                  </div>
                  <div className="learning-topic">
                    <span className="topic-icon">🛡️</span>
                    <span>Information Security</span>
                  </div>
                  <div className="learning-topic">
                    <span className="topic-icon">🔍</span>
                    <span>Vulnerability Assessment</span>
                  </div>
                  <div className="learning-topic">
                    <span className="topic-icon">🎯</span>
                    <span>Penetration Testing Fundamentals</span>
                  </div>
                  <div className="learning-topic">
                    <span className="topic-icon">🔧</span>
                    <span>Cybersecurity Tools and Techniques</span>
                  </div>
                </div>
              </div>
            </article>
          </div>

          <div className="info-grid">
            <article className="info-card">
              <h3>Security Focus Areas</h3>
              <ul>
                <li>Vulnerability assessment and penetration testing methodologies</li>
                <li>Security alert triage and incident response workflows</li>
                <li>Secure application development and code review practices</li>
                <li>Network security fundamentals and monitoring techniques</li>
              </ul>
            </article>
            <article className="info-card">
              <h3>Development Practices</h3>
              <ul>
                <li>Version control with Git and collaborative development on GitHub</li>
                <li>Python and JavaScript for security tool development</li>
                <li>React for building security dashboards and interfaces</li>
                <li>AWS cloud services and secure deployment patterns</li>
              </ul>
            </article>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="section reveal">
          <div className="section-heading">
            <p className="eyebrow">Contact</p>
            <h2>Let's collaborate on meaningful security projects.</h2>
          </div>
          <div className="contact-grid">
            <div className="contact-card">
              <h3>Get in Touch</h3>
              <p>
                Open to internship opportunities, security collaborations, and conversations around cybersecurity and technology.
              </p>
              <ul>
                <li>Email: <a href="mailto:nithyavelu45@gmail.com">nithyavelu45@gmail.com</a></li>
                <li>Phone: <a href="tel:+918610285070">8610285070</a></li>
                <li>Location: Coimbatore, Tamil Nadu, India</li>
                <li>
                  LinkedIn: <a href="https://www.linkedin.com/in/nithya-velu/" target="_blank" rel="noreferrer">
                    linkedin.com/in/nithya-velu
                  </a>
                </li>
                <li>
                  GitHub: <a href="https://github.com/nithyaveluac-ui" target="_blank" rel="noreferrer">
                    github.com/nithyaveluac-ui
                  </a>
                </li>
              </ul>
            </div>
            <form className="contact-card form-card" onSubmit={handleFormSubmit}>
              <label>
                <span>Name</span>
                <input name="name" type="text" placeholder="Your name" required disabled={isSubmitting} />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" placeholder="you@example.com" required disabled={isSubmitting} />
              </label>
              <label>
                <span>Message</span>
                <textarea name="message" rows="4" placeholder="Tell me about your idea or opportunity" required disabled={isSubmitting}></textarea>
              </label>
              <div className="form-actions">
                <button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
                {formStatus && (
                  <span 
                    className={`form-status ${formStatus.includes('success') ? 'success' : 'error'}`}
                    aria-live="polite"
                  >
                    {formStatus}
                  </span>
                )}
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* CERTIFICATE MODAL */}
      {certModalOpen && selectedCert && (
        <div 
          className="cert-modal-overlay"
          onClick={() => setCertModalOpen(false)}
        >
          <div className="cert-modal" onClick={(e) => e.stopPropagation()}>
            <button 
              className="cert-modal-close"
              onClick={() => setCertModalOpen(false)}
              aria-label="Close modal"
            >
              ✕
            </button>
            <img src={selectedCert.imageUrl} alt={selectedCert.title} />
            <div className="cert-modal-info">
              <h3>{selectedCert.title}</h3>
              <p>{selectedCert.organization} • {selectedCert.issueDate}</p>
            </div>
          </div>
        </div>
      )}

      <footer>
        <p>© {new Date().getFullYear()} Nithya Velu. Building a more secure digital future.</p>
      </footer>
    </>
  )
}

export default App
