
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Play, Menu, X } from 'lucide-react'
import './App.css'
import Login from "./admin/Login";
import AdminLayout from "./admin/AdminLayout";


// IMPACT STATS
const stats = [
  { number: '120+', label: 'Projects Delivered' },
  { number: '25M+', label: 'Audience Reach' },
  { number: '₹2.5Cr+', label: 'Business Generated' },
  { number: '40+', label: 'Happy Clients' },
]

// PORTFOLIO PROJECTS

// PORTFOLIO PROJECTS
const projects = [
  {
    id: 1,
    title: 'GYAN TV - Promotional Video',
    category: 'VIDEO EDITING',
    type: 'Video Editing',
    image: 'https://res.cloudinary.com/h2c1rkad/video/upload/so_0,w_800,h_600,c_fill,q_auto/v1795757367/5.MP4_OF_GYAN_TV.jpg',
    video: 'https://res.cloudinary.com/h2c1rkad/video/upload/v1795757367/5.MP4_OF_GYAN_TV.mp4',
  },
  {
    id: 2,
    title: 'GYAN TV - UGC Male Ad',
    category: 'VIDEO EDITING',
    type: 'Video Editing',
    image: 'https://res.cloudinary.com/h2c1rkad/video/upload/so_0,w_800,h_600,c_fill,q_auto/v1795757350/7.MP4_OF_GYAN_TV.UGC_MALE.jpg',
    video: 'https://res.cloudinary.com/h2c1rkad/video/upload/v1795757350/7.MP4_OF_GYAN_TV.UGC_MALE.mp4',
  },
  {
    id: 3,
    title: 'Amber Heights - Project Film',
    category: 'VIDEO EDITING',
    type: 'Video Editing',
    image: 'https://res.cloudinary.com/h2c1rkad/video/upload/so_0,w_800,h_600,c_fill,q_auto/v1795757326/Amber_heights_.jpg',
    video: 'https://res.cloudinary.com/h2c1rkad/video/upload/v1795757326/Amber_heights_.mp4',
  },
  {
    id: 4,
    title: 'Suri Sir - Fitness Promo',
    category: 'VIDEO EDITING',
    type: 'Video Editing',
    image: 'https://res.cloudinary.com/h2c1rkad/video/upload/so_0,w_800,h_600,c_fill,q_auto/v1795757320/VF_SURI_SIR_JULY_2026.mp4_01.01.jpg',
    video: 'https://res.cloudinary.com/h2c1rkad/video/upload/v1795757320/VF_SURI_SIR_JULY_2026.mp4_01.01.mp4',
  },
  {
    id: 5,
    title: 'EF Coaches - Workout Promo',
    category: 'VIDEO EDITING',
    type: 'Video Editing',
    image: 'https://res.cloudinary.com/h2c1rkad/video/upload/so_0,w_800,h_600,c_fill,q_auto/v1795757316/EF_COACHES_WORKOUT_AUG_2026.jpg',
    video: 'https://res.cloudinary.com/h2c1rkad/video/upload/v1795757316/EF_COACHES_WORKOUT_AUG_2026.mp4',
  },
  {
    id: 6,
    title: 'VF Duo - Workout Promo',
    category: 'VIDEO EDITING',
    type: 'Video Editing',
    image: 'https://res.cloudinary.com/h2c1rkad/video/upload/so_0,w_800,h_600,c_fill,q_auto/v1795757313/VF_DUO_WORKOUT_AUG_2026.jpg',
    video: 'https://res.cloudinary.com/h2c1rkad/video/upload/v1795757313/VF_DUO_WORKOUT_AUG_2026.mp4',
  },
  {
    id: 7,
    title: 'Creative Campaign - August 2026',
    category: 'VIDEO EDITING',
    type: 'Video Editing',
    image: 'https://res.cloudinary.com/h2c1rkad/video/upload/so_0,w_800,h_600,c_fill,q_auto/v1795757280/VID-20260830-WA0007.jpg',
    video: 'https://res.cloudinary.com/h2c1rkad/video/upload/v1795757280/VID-20260830-WA0007.mp4',
  },
  {
    id: 8,
    title: 'Malang Cafe - Brand Film',
    category: 'VIDEO EDITING',
    type: 'Video Editing',
    image: 'https://res.cloudinary.com/h2c1rkad/video/upload/so_0,w_800,h_600,c_fill,q_auto/v1795757272/Malang_cafe.jpg',
    video: 'https://res.cloudinary.com/h2c1rkad/video/upload/v1795757272/Malang_cafe.mp4',
  },

  // EXISTING ANIMATION PROJECTS - PRESERVED
  {
    id: 9,
    title: 'Motion Experiment',
    category: 'ANIMATION',
    type: 'Animation',
    image: '/images/animation-01.jpg',
    video: '/videos/animation-01.mp4',
  },
{
  id: 10,
  title: '3D Animation - Project 02',
  category: 'ANIMATION',
  type: 'Animation',
  image: 'https://res.cloudinary.com/h2c1rkad/video/upload/so_0,w_800,h_600,c_fill,q_auto/v1795774398/animation_second_video.jpg',
  video: 'https://res.cloudinary.com/h2c1rkad/video/upload/v1795774398/animation_second_video.mp4',
},
  {
  id: 11,
  title: '3D Animation - Project 03',
  category: 'ANIMATION',
  type: 'Animation',
  image: 'https://res.cloudinary.com/h2c1rkad/video/upload/so_0,w_800,h_600,c_fill,q_auto/v1795774799/animation_3_video.jpg',
  video: 'https://res.cloudinary.com/h2c1rkad/video/upload/v1795774799/animation_3_video.mp4',
},
{
  id: 12,
  title: 'Jawa - Cinematic Edit',
  category: 'VIDEO EDITING',
  type: 'Video Editing',
  image: 'https://res.cloudinary.com/h2c1rkad/video/upload/so_0,w_800,h_600,c_fill,q_auto/v1795775443/Jawa_edit.jpg',
  video: 'https://res.cloudinary.com/h2c1rkad/video/upload/v1795775443/Jawa_edit.mp4',
},
]

// SERVICES
const services = [
  {
    number: '01',
    title: 'Video Editing',
    description:
      'Cinematic storytelling, brand films and engaging content that captures attention.',
    tag: 'VISUAL STORYTELLING',
  },
  {
    number: '02',
    title: '2D & 3D Animation',
    description:
      'Bringing ideas to life through expressive animation and immersive 3D visuals.',
    tag: 'MOVEMENT & DEPTH',
  },
  {
    number: '03',
    title: 'Visual Effects',
    description:
      'Creating seamless visual illusions and extraordinary cinematic experiences.',
    tag: 'VFX & COMPOSITING',
  },
  {
    number: '04',
    title: 'CGI & 3D Visualization',
    description:
      'Transforming concepts into detailed, realistic and visually striking renders.',
    tag: 'DIGITAL REALISM',
  },
  {
    number: '05',
    title: 'Motion Graphics',
    description:
      'Combining typography, design and movement to communicate with impact.',
    tag: 'DESIGN IN MOTION',
  },
  {
    number: '06',
    title: 'Creative Digital Experiences',
    description:
      'Crafting creative campaigns and digital content that make brands memorable.',
    tag: 'CREATIVE DIRECTION',
  },
  {
    number: '07',
    title: 'Web Development',
    description:
      'Building modern, responsive and interactive websites that turn visitors into customers.',
    tag: 'DIGITAL DEVELOPMENT',
  },
]

// CLIENTS — SECTION 04
// Replace placeholder details with real client information later.


const clients = [
  {
    id: 1,
    name: 'Rangrezz Kitchen',
    category: 'FOOD & HOSPITALITY',
    logo: '',
    about:
      'Rangrezz Kitchen is a restaurant offering a welcoming dining experience with a focus on quality food, taste, and customer satisfaction.',
    work:
      "Creative and digital support to strengthen the restaurant's brand presence and connect with its target audience.",
    services: [
      'Branding',
      'Social Media',
      'Digital Marketing',
    ],
    link: '',
  },
  {
    id: 2,
    name: 'Amber Sunshine City Towers',
    category: 'REAL ESTATE',
    logo: '',
    about:
      'Amber Sunshine City Towers is a residential real estate development by Amber Sunshine Group, designed to offer modern apartment living and a comfortable community lifestyle.',
    work:
      'Creative communication and digital brand support to showcase the residential project and build awareness among potential homebuyers.',
    services: [
      'Social Media',
      'Creative Design',
      'Digital Marketing',
    ],
    link: '',
  },
  {
    id: 3,
    name: 'The Jass Grand',
    category: 'HOTEL & HOSPITALITY',
    logo: '',
    about:
      'The Jass Grand is a hospitality establishment focused on providing guests with a comfortable stay and a welcoming hospitality experience.',
    work:
      "Creative and digital support to enhance the hotel's online presence and strengthen its brand identity.",
    services: [
      'Branding',
      'Social Media',
      'Digital Marketing',
    ],
    link: '',
  },
  {
    id: 4,
    name: 'Ply Mahal',
    category: 'FURNITURE & INTERIOR MATERIALS',
    logo: '',
    about:
      'Ply Mahal operates in the furniture and interior materials industry, offering solutions for spaces that value quality, functionality, and design.',
    work:
      'Creative brand communication and digital support to showcase its business offerings and strengthen customer engagement.',
    services: [
      'Branding',
      'Social Media',
      'Creative Design',
    ],
    link: '',
  },
]

// PAN-INDIA SERVICES — SECTION 05

const panIndiaServices = [
  {
    number: '01',
    title: 'Creative Production',
    tag: 'VISUAL STORYTELLING',
    description:
      'Powerful visuals and creative content that help brands communicate, connect and stand out.',
    items: [
      'Video Editing',
      '2D & 3D Animation',
      'Visual Effects',
      'CGI & 3D Visualization',
      'Motion Graphics',
    ],
  },
  {
    number: '02',
    title: 'Influencer Marketing',
    tag: 'CREATOR CONNECTIONS',
    description:
      'Connecting brands with relevant creators through meaningful collaborations and strategic campaigns.',
    items: [
      'Creator Collaborations',
      'Brand Promotions',
      'Campaign Planning',
      'Influencer Outreach',
    ],
  },
  {
    number: '03',
    title: 'Digital Experiences',
    tag: 'DIGITAL INNOVATION',
    description:
      'Building modern digital identities and experiences that make brands memorable.',
    items: [
      'Website Development',
      'Digital Branding',
      'Creative Digital Experiences',
    ],
  },
]
// BEHIND THE SCENES — SECTION 06
const btsImages = [
  {
    id: 1,
    title: 'The Creative Process',
    category: 'CREATIVE DIRECTION',
    image: '/images/bts-01.jpg',
  },
  {
    id: 2,
    title: 'Behind The Lens',
    category: 'PRODUCTION',
    image: '/images/bts-02.jpg',
  },
  {
    id: 3,
    title: 'Frames In Progress',
    category: 'VIDEO EDITING',
    image: '/images/bts-03.jpg',
  },
  {
    id: 4,
    title: 'Ideas Taking Shape',
    category: 'DESIGN & MOTION',
    image: '/images/bts-04.jpg',
  },
  {
    id: 5,
    title: 'Made with passion',
    category: 'The FINAL TOUCH ',
    image: '/images/bts-05.jpg',
  },
  {
    id: 6,
    title: 'The TEAM',
    category: 'TEAM & CULTURE',
    image: '/images/bts-06.jpg',
  },
]


function App() {
  // PORTFOLIO STATES
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  // MOBILE NAVIGATION STATE
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  // ADMIN ROUTE


  // FILTER PROJECTS
  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter(
          (project) => project.type === activeCategory
        )

  // CLOSE VIDEO AND MOBILE MENU WITH ESCAPE KEY
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null)
        setMobileMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [])

  // CLOSE MOBILE MENU WHEN A LINK IS CLICKED
  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }
  // ADMIN LOGIN ROUTE
if (window.location.pathname === "/admin/login") {
  return <Login />;
}

// ADMIN DASHBOARD ROUTE
if (window.location.pathname === "/admin") {
  return <AdminLayout />;
}

  return (
    <main>
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#" className="logo" onClick={closeMobileMenu}>
          ZENO<span>WOROX</span><i>.</i>
        </a>

        <div
          className="nav-links"
          id="mobile-navigation"
          style={
            mobileMenuOpen
              ? {
                  display: 'flex',
                  position: 'absolute',
                  top: '72px',
                  left: 0,
                  right: 0,
                  flexDirection: 'column',
                  alignItems: 'stretch',
                  gap: 0,
                  padding: '12px 6% 20px',
                  background: 'rgba(8, 6, 13, 0.97)',
                  backdropFilter: 'blur(18px)',
                  borderBottom: '1px solid rgba(169, 112, 255, 0.2)',
                }
              : undefined
          }
        >
          <a
            href="#home"
            onClick={closeMobileMenu}
            style={mobileMenuOpen ? { padding: '15px 0' } : undefined}
          >
            Home
          </a>

          <a
            href="#work"
            onClick={closeMobileMenu}
            style={mobileMenuOpen ? { padding: '15px 0' } : undefined}
          >
            Our Work
          </a>
          <a
            href="#clients"
            onClick={closeMobileMenu}
            style={mobileMenuOpen ? { padding: '15px 0' } : undefined}
          >
            Clients
          </a>
          <a
            href="#pan-india"
            onClick={closeMobileMenu}
            style={mobileMenuOpen ? { padding: '15px 0' } : undefined}
          >
            Pan-India
          </a>

          <a
            href="#services"
            onClick={closeMobileMenu}
            style={mobileMenuOpen ? { padding: '15px 0' } : undefined}
          >
            Services
          </a>
            

          <a
            href="#about"
            onClick={closeMobileMenu}
            style={mobileMenuOpen ? { padding: '15px 0' } : undefined}
          >
            About
          </a>

          {mobileMenuOpen && (
            <a
              href="#contact"
              onClick={closeMobileMenu}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '15px 0',
                color: '#cba7ff',
              }}
            >
              Let's Talk <ArrowUpRight size={17} />
            </a>
          )}
        </div>

        <a href="#contact" className="nav-cta">
          Let's Talk <ArrowUpRight size={17} />
        </a>

        <button
          className="mobile-menu"
          type="button"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-glow"></div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="eyebrow">
            <span className="status-dot"></span>
            INDEPENDENT CREATIVE DIGITAL AGENCY
          </div>

          <h1>
            WE CREATE
            <br />
            <span>BEYOND</span> LIMITS.
          </h1>

          <p className="hero-description">
            We turn bold ideas into extraordinary digital experiences.
            From cinematic visuals to powerful digital identities,
            we make brands impossible to ignore.
          </p>

          <div className="hero-actions">
            <a href="#work" className="primary-btn">
              Explore Our Work <ArrowUpRight size={19} />
            </a>

            <a href="#work" className="secondary-btn">
              <span className="play-icon">
                <Play size={13} fill="currentColor" />
              </span>
              Discover AGENCY
            </a>
          </div>

          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line"></span>
            <span>01 / 04</span>
          </div>
        </motion.div>

        {/* EXISTING 3D ORB */}
        <motion.div
          className="orb-area"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          <div className="orb-ring ring-one"></div>
          <div className="orb-ring ring-two"></div>

          <div className="orb">
            <div className="orb-highlight"></div>
          </div>

          <div className="orb-caption">
            <span>CREATIVITY</span>
            <span>WITHOUT LIMITS</span>
          </div>

          <div className="orb-coordinate">
            27°34' N / 78°05' E
          </div>
        </motion.div>

        <div className="hero-index">
          CREATIVE AGENCY — 2026
        </div>
      </section>

      {/* IMPACT STATS */}
      <section className="stats-section" id="about">
        <div className="stats-heading">
          <span>OUR IMPACT</span>
          <p>Ideas transformed into measurable results.</p>
        </div>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <motion.div
              className="stat-card"
              key={stat.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
            >
              <h2>{stat.number}</h2>
              <p>{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PREMIUM VIDEO PORTFOLIO */}
      <section className="portfolio-section" id="work">
        <div className="portfolio-heading">
          <div>
            <span className="section-label">
              02 — SELECTED WORK
            </span>

            <h2>
              OUR CREATIVE
              <br />
              <span>UNIVERSE.</span>
            </h2>
          </div>

          <p>
            A collection of ideas, visuals and stories
            crafted to make an impact.
          </p>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="portfolio-filters">
          {['All', 'Video Editing', 'Animation'].map((category) => (
            <button
              key={category}
              type="button"
              className={
                activeCategory === category ? 'active' : ''
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* PROJECT GRID */}
        <div className="portfolio-grid">
          {filteredProjects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              onClick={() => setSelectedProject(project)}
            >
              <div className="project-image">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                />

                <div className="project-play">
                  <Play size={23} fill="currentColor" />
                </div>

                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <div className="project-info">
                <h3>{project.title}</h3>
                <ArrowUpRight size={20} />
              </div>
            </motion.article>
          ))}
        </div>

        {/* VIDEO PLAYER MODAL */}
        {selectedProject && (
          <div
            className="video-modal"
            onClick={() => setSelectedProject(null)}
            role="presentation"
          >
            <div
              className="video-modal-content"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="modal-close"
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close video"
              >
                <X size={24} />
              </button>

              <video
                key={selectedProject.video}
                src={selectedProject.video}
                controls
                autoPlay
                playsInline
                preload="metadata"
              >
                Your browser does not support HTML video.
              </video>

              <div className="modal-info">
                <span>{selectedProject.category}</span>
                <h3>{selectedProject.title}</h3>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* SERVICES */}
      <section className="services-section" id="services">
        <div className="services-container">
          <motion.div
            className="services-heading"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="services-title-group">
              <span className="section-label">
                03 — WHAT WE DO
              </span>

              <h2>
                BUILT TO MAKE
                <br />
                <span>YOU STAND OUT.</span>
              </h2>
            </div>

            <p className="services-intro">
              From powerful visuals to meaningful digital experiences,
              we bring creativity and technology together to help
              ambitious brands stand out.
            </p>
          </motion.div>

          <div className="services-grid">
            {services.map((service, index) => (
              <motion.article
                className="service-card"
                key={service.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: (index % 3) * 0.1,
                }}
              >
                <div className="service-card-top">
                  <span className="service-number">
                    {service.number}
                  </span>

                  <span className="service-arrow">
                    <ArrowUpRight size={21} />
                  </span>
                </div>

                <div className="service-card-content">
                  <span className="service-tag">
                    {service.tag}
                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>
                </div>

                <div className="service-card-line"></div>
              </motion.article>
            ))}
          </div>

          <div className="services-bottom">
            <span>ONE VISION. ENDLESS POSSIBILITIES.</span>

            <a href="#contact">
              LET'S CREATE SOMETHING
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
      
      {/* OUR CLIENTS — SECTION 04 */}
      <section className="clients-section" id="clients">
        <div className="clients-container">

          <motion.div
            className="clients-heading"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div>
              <span className="section-label">
                04 — OUR CLIENTS
              </span>

              <h2>
                GOOD PEOPLE.
                <br />
                <span>GREAT COLLABORATIONS.</span>
              </h2>
            </div>

            <p>
              We collaborate with ambitious brands, creators and
              businesses to turn bold ideas into meaningful
              creative experiences.
            </p>
          </motion.div>

          <div className="clients-grid">
            {clients.map((client, index) => (
              <motion.article
                className="client-card"
                key={client.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.1,
                }}
              >
                <div className="client-card-top">

                  <div className="client-logo">
                    {client.logo ? (
                      <img
                        src={client.logo}
                        alt={`${client.name} logo`}
                        loading="lazy"
                      />
                    ) : (
                      <span>
                        {String(client.id).padStart(2, '0')}
                      </span>
                    )}
                  </div>

                  <span className="client-category">
                    {client.category}
                  </span>

                </div>

                <div className="client-main-info">
                  <h3>{client.name}</h3>
                  <p>{client.about}</p>
                </div>

                <div className="client-work">
                  <span className="client-detail-label">
                    WHAT WE DID
                  </span>

                  <p>{client.work}</p>
                </div>

                <div className="client-services">
                  <span className="client-detail-label">
                    SERVICES
                  </span>

                  <div className="client-tags">
                    {client.services.map((service, serviceIndex) => (
                      <span key={`${client.id}-${serviceIndex}`}>
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                {client.link && (
                  <a
                    className="client-link"
                    href={client.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    EXPLORE CLIENT
                    <ArrowUpRight size={17} />
                  </a>
                )}

                <div className="client-card-line"></div>
              </motion.article>
            ))}
          </div>

          <div className="clients-bottom">
            <span>BUILT THROUGH CREATIVITY. POWERED BY COLLABORATION.</span>

            <a href="#contact">
              WORK WITH US
              <ArrowUpRight size={17} />
            </a>
          </div>

        </div>
      </section>
            {/* PAN-INDIA SERVICES — SECTION 05 */}
      <section className="pan-india-section" id="pan-india">
        <div className="pan-india-container">

          {/* SECTION HEADING */}
          <motion.div
            className="pan-india-heading"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div>
              <span className="section-label">
                05 — PAN-INDIA SERVICES
              </span>

              <h2>
                PAN -INDIA SERVICES.
                <br />
                <span>ACROSS INDIA.</span>
              </h2>
            </div>

            <p>
              We help brands grow through powerful visuals,
              digital experiences and creator-led marketing.
              Wherever your brand is, creativity connects us.
            </p>
          </motion.div>

          {/* INDIA NETWORK VISUAL */}
          <motion.div
            className="india-network"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9 }}
          >
            <div className="india-network-glow"></div>

            <div className="india-network-copy">
              <span className="network-label">
                OUR REACH
              </span>

              <h3>
                ONE COUNTRY.
                <br />
                <span>ENDLESS POSSIBILITIES.</span>
              </h3>

              <p>
                Nationwide remote collaboration.
                Creative solutions without boundaries.
              </p>
            </div>

            <div className="india-map-wrap">
              <svg
  className="india-map"
  viewBox="0 0 360 390"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  aria-hidden="true"
>
  <defs>
    <linearGradient
      id="indiaGradient"
      x1="70"
      y1="20"
      x2="280"
      y2="350"
      gradientUnits="userSpaceOnUse"
    >
      <stop stopColor="#D5B5FF" />
      <stop offset="0.5" stopColor="#A970FF" />
      <stop offset="1" stopColor="#6426A8" />
    </linearGradient>

    <filter id="indiaGlow">
      <feGaussianBlur stdDeviation="5" />
    </filter>
  </defs>

  {/* Actual India map */}
  {/* ACTUAL INDIA MAP */}
<image
  href="/1920px-India_outline.svg.webp"
  x="60"
  y="-2"
  width="336"
  height="380"
  preserveAspectRatio="xMidYMid meet"
  className="india-map-image"
/>

  {/* Network connections */}
 {/* Network connections */}
<g className="india-network-lines" transform="translate(0, 25)">
  <path d="M155 75 L185 125 L220 105" />
  <path d="M185 125 L150 190 L185 245" />
  <path d="M150 190 L105 150" />
  <path d="M185 125 L185 245" />
  <path d="M185 245 L210 195" />
  <path d="M185 125 L245 145" />
</g>

{/* Connection points */}
<g className="india-network-points" transform="translate(0, 25)">
  <circle cx="155" cy="75" r="5" />
  <circle cx="185" cy="125" r="6" />
  <circle cx="220" cy="105" r="5" />
  <circle cx="105" cy="150" r="4" />
  <circle cx="150" cy="190" r="5" />
  <circle cx="210" cy="195" r="4" />
  <circle cx="185" cy="245" r="6" />
  <circle cx="245" cy="145" r="4" />
</g>
</svg>

              <span className="map-caption">
                CONNECTING CREATIVITY ACROSS INDIA
              </span>
            </div>

            <div className="india-network-bottom">
              <span>REMOTE COLLABORATION</span>
              <span className="network-divider"></span>
              <span>NATIONWIDE REACH</span>
            </div>
          </motion.div>

          {/* SERVICE CATEGORIES */}
          <div className="pan-india-services-grid">
            {panIndiaServices.map((service, index) => (
              <motion.article
                className="pan-india-card"
                key={service.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.12,
                }}
              >
                <div className="pan-india-card-top">
                  <span>{service.number}</span>

                  <ArrowUpRight size={21} />
                </div>

                <span className="pan-india-card-tag">
                  {service.tag}
                </span>

                <h3>{service.title}</h3>

                <p className="pan-india-card-description">
                  {service.description}
                </p>

                <div className="pan-india-card-divider"></div>

                <div className="pan-india-capabilities">
                  {service.items.map((item) => (
                    <span key={item}>
                      {item}
                    </span>
                  ))}
                </div>

                <div className="pan-india-card-line"></div>
              </motion.article>
            ))}
          </div>

          {/* FINAL CTA */}
          <motion.div
            className="pan-india-bottom"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div>
              <span>ONE CREATIVE PARTNER. NATIONWIDE POSSIBILITIES.</span>

              <h3>
                YOUR BRAND. OUR CREATIVITY.
                <br />
                <span>ONE INDIA.</span>
              </h3>
            </div>

            <a href="#contact">
              LET'S COLLABORATE
              <ArrowUpRight size={18} />
            </a>
          </motion.div>

        </div>
      </section>
      {/* BEHIND THE SCENES — SECTION 06 */}
<section className="bts-section" id="bts">
  <div className="bts-container">

    {/* SECTION HEADING */}
    <motion.div
      className="bts-heading"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
    >
      <div>
        <span className="section-label">
          06 — BEHIND THE SCENES
        </span>

        <h2>
          BEHIND THE
          <br />
          <span>CREATION.</span>
        </h2>
      </div>

      <p>
        Every great visual has a story behind it.
        Take a look at the people, ideas and creative
        process that bring our work to life.
      </p>
    </motion.div>

    {/* BTS IMAGE GALLERY */}
    <div className="bts-grid">
      {btsImages.map((item, index) => (
        <motion.article
          className="bts-card"
          key={item.id}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.55,
            delay: index * 0.1,
          }}
        >
          <div className="bts-image">
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
            />

            <div className="bts-image-overlay" />

            <span className="bts-image-number">
              0{item.id}
            </span>

            <div className="bts-image-content">
              <span>{item.category}</span>
              <h3>{item.title}</h3>
            </div>

            <ArrowUpRight className="bts-image-arrow" size={22} />
          </div>
        </motion.article>
      ))}
    </div>

    {/* BOTTOM TEXT */}
    <div className="bts-bottom">
      <span>BEHIND EVERY FRAME. A STORY WORTH TELLING.</span>

      <a href="#contact">
        LET'S CREATE TOGETHER
        <ArrowUpRight size={17} />
      </a>
    </div>

  </div>
</section>


      {/* FOOTER */}
      <footer id="contact">
        <p>HAVE A PROJECT IN MIND?</p>

        <h2>
          LET'S CREATE
          <br />
          SOMETHING <span>ICONIC.</span>
        </h2>

        <a href="mailto:hello@zenworox.com">
          START A PROJECT <ArrowUpRight size={18} />
        </a>

        <div className="footer-bottom">
          <span>© 2026 ZENWOROX</span>
          <span>CREATIVITY WITHOUT LIMITS.</span>
        </div>
      </footer>
    </main>
  )
}

export default App;
