import React, { useState, useEffect, useRef } from 'react';

const globalStyles = `
  /* --- RESET & BASIC STYLES --- */
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { background-color: #050505; color: #ffffff; font-family: "Inter", sans-serif; overflow-x: hidden; line-height: 1.5; }
  html { scroll-behavior: smooth; }
  a { text-decoration: none; color: white; transition: opacity 0.3s ease; }
  a:hover { opacity: 0.7; }
  ul { list-style: none; }

  /* --- NAVIGATION --- */
  nav { position: fixed; top: 0; width: 100%; display: flex; justify-content: space-between; align-items: center; padding: 4rem 4rem 2rem 4rem; z-index: 2000; background: linear-gradient(to bottom, rgba(0, 0, 0, 0.4), transparent); transition: transform 0.4s ease-in-out, background 0.4s ease; }
  nav.nav-hidden { transform: translateY(-100%); }
  .logo { display: flex; align-items: center; gap: 10px; z-index: 2001; }

  /* --- HAMBURGER MENU --- */
  .hamburger { cursor: pointer; z-index: 2001; width: 30px; height: 20px; display: flex; flex-direction: column; justify-content: space-between; }
  .bar { width: 100%; height: 2px; background-color: #fff; transition: all 0.3s ease; }
  .hamburger.active .bar:nth-child(1) { transform: translateY(9px) rotate(45deg); }
  .hamburger.active .bar:nth-child(2) { opacity: 0; }
  .hamburger.active .bar:nth-child(3) { transform: translateY(-9px) rotate(-45deg); }

  /* --- OVERLAY MENU --- */
  .nav-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100vh; background-color: rgba(5, 5, 5, 0.98); backdrop-filter: blur(10px); z-index: 1500; display: flex; flex-direction: column; justify-content: center; align-items: center; opacity: 0; visibility: hidden; transition: all 0.4s ease; }
  .nav-overlay.open { opacity: 1; visibility: visible; }
  .nav-overlay ul { text-align: center; }
  .nav-overlay li { margin: 2rem 0; opacity: 0; transform: translateY(20px); transition: all 0.4s ease; }
  .nav-overlay.open li:nth-child(1) { transition-delay: 0.1s; opacity: 1; transform: translateY(0); }
  .nav-overlay.open li:nth-child(2) { transition-delay: 0.2s; opacity: 1; transform: translateY(0); }
  .nav-overlay.open li:nth-child(3) { transition-delay: 0.3s; opacity: 1; transform: translateY(0); }
  .nav-overlay.open li:nth-child(4) { transition-delay: 0.4s; opacity: 1; transform: translateY(0); }
  .nav-overlay.open li:nth-child(5) { transition-delay: 0.5s; opacity: 1; transform: translateY(0); }
  .nav-overlay a { font-family: "Orbitron", sans-serif; font-size: 2.5rem; font-weight: 500; text-transform: uppercase; letter-spacing: 4px; color: #fff; }
  .nav-overlay a:hover { color: #ccc; }
  .nav-overlay a.active-link { color: #cfa156; }

  /* --- HERO SECTION --- */
  .hero { position: relative; height: 100vh; width: 100%; background-image: linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 10%, transparent 40%), url("images/KG BG.png"); background-size: cover; background-repeat: no-repeat; background-position: center; background-attachment: fixed; display: flex; flex-direction: column; justify-content: flex-start; align-items: flex-start; padding: 0; }
  .hero::after { content: ''; position: absolute; bottom: 0; left: 0; width: 100%; height: 300px; background: linear-gradient(to bottom, transparent, #0b0b0b); pointer-events: none; }
  .hero-text-container { position: absolute; top: 220px; left: 6rem; text-align: left; z-index: 10; max-width: 60%; }
  .btn-discover { position: absolute; top: 235px; right: 6rem; display: flex; align-items: center; gap: 12px; font-family: "Inter", sans-serif; font-size: 1.2rem; font-weight: 400; text-transform: capitalize; color: #ffffff; background: transparent; border: none; cursor: pointer; z-index: 10; text-shadow: 0 2px 10px rgba(0,0,0,0.5); }
  .btn-discover:hover { opacity: 1; text-shadow: 0 0 10px rgba(255, 255, 255, 0.6); }
  .arrow-icon { font-size: 1.4rem; transition: transform 0.3s ease; }
  .btn-discover:hover .arrow-icon { transform: translateX(5px); }

  /* --- MODELS SECTION --- */
  .models-feature { position: relative; height: 100vh; width: 100%; background-color: #0b0b0b; overflow: hidden; }
  .model-bg { position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; transition: opacity 0.6s ease-in-out; opacity: 0; z-index: 1; }
  .model-bg.active { opacity: 1; }
  .models-overlay { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(180deg, 50%, transparent, rgb(22, 21, 21) 100%); z-index: 2; }
  .model-nav-bar { position: absolute; top: 50px; left: 6rem; right: 6rem; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.2); padding-bottom: 10px; z-index: 10; }
  .nav-tabs { display: flex; gap: 3rem; }
  .tab-btn { background: none; border: none; color: rgba(255,255,255,0.6); font-family: "Inter", sans-serif; font-size: 0.9rem; font-weight: 500; cursor: pointer; padding-bottom: 10px; position: relative; transition: color 0.3s ease; }
  .tab-btn:hover, .tab-btn.active { color: #fff; }
  .tab-btn.active::after { content: ''; position: absolute; bottom: -11px; left: 0; width: 100%; height: 2px; background-color: #fff; }
  .model-discover-btn { display: flex; align-items: center; gap: 10px; color: #fff; font-size: 0.9rem; border: 1px solid rgba(255,255,255,0.4); padding: 0.8rem 1.5rem; border-radius: 4px; transition: all 0.3s ease; }
  .model-discover-btn:hover { background: rgba(255,255,255,0.1); border-color: #fff; }
  .model-text-content { position: absolute; top: 25%; left: 6rem; z-index: 10; max-width: 800px; pointer-events: none; }
  .big-headline { font-family: "Orbitron", sans-serif; font-size: 4.5rem; font-weight: 700; line-height: 1.1; text-transform: uppercase; margin-bottom: 1rem; opacity: 0; transform: translateY(20px); transition: all 0.6s ease; }
  .big-headline.active { opacity: 1; transform: translateY(0); }

  /* --- STATS SECTION --- */
  .stats { display: flex; justify-content: space-around; padding: 6rem 2rem; background-color: #000; text-align: center; }
  .stat-item h3 { font-size: 4rem; font-weight: 800; color: #fff; margin-bottom: 10px; }
  .stat-item p { color: #666; text-transform: uppercase; letter-spacing: 2px; font-size: 0.8rem; }

  /* --- INNOVATIONS SECTION --- */
  .innovations-section { background-color: #000; color: #fff; padding: 6rem 6rem; font-family: "Inter", sans-serif; border-top: 1px solid #111; }
  .innovations-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 4rem; }
  .sub-label { font-family: "Orbitron", sans-serif; font-size: 0.9rem; color: #fff; text-transform: uppercase; letter-spacing: 1px; max-width: 200px; line-height: 1.4; }
  .innovations-title { font-family: "Orbitron", sans-serif; font-size: 5rem; font-weight: 700; line-height: 0.9; text-transform: uppercase; text-align: right; }
  .innovations-content { display: flex; align-items: center; justify-content: space-between; gap: 4rem; }
  .innovations-text-block { flex: 1; max-width: 500px; }
  .innovations-text-block p { font-size: 1.1rem; line-height: 1.6; color: #ccc; margin-bottom: 3rem; }
  .innovations-btn { display: inline-flex; align-items: center; gap: 10px; font-size: 1rem; color: #fff; border: 1px solid rgba(255,255,255,0.3); padding: 1rem 2rem; border-radius: 4px; transition: all 0.3s ease; }
  .innovations-btn:hover { background: #fff; color: #000; }
  .innovations-image-block { flex: 1.5; display: flex; justify-content: flex-end; }
  .innovations-image-block img { width: 100%; max-width: 900px; height: auto; object-fit: cover; }

  /* --- FOOTER --- */
  footer { background-color: #ffffff; color: #000000; padding: 4rem 6rem; font-family: "Inter", sans-serif; }
  .footer-top { display: flex; justify-content: space-between; align-items: flex-start; padding-bottom: 4rem; border-bottom: 1px solid #e0e0e0; }
  .footer-headline h2 { font-family: "Montserrat", sans-serif; font-size: 5rem; font-weight: 800; line-height: 1; text-transform: uppercase; max-width: 600px; margin-bottom: 2rem; }
  .footer-links-container { display: flex; gap: 4rem; }
  .footer-column h5 { font-size: 1rem; font-weight: 600; margin-bottom: 1.5rem; color: #000; }
  .footer-column ul li { margin-bottom: 0.8rem; }
  .footer-column ul li a { color: #333; font-size: 0.9rem; font-weight: 500; transition: color 0.3s ease; }
  .footer-column ul li a:hover { color: #000; opacity: 1; }
  .footer-bottom { display: flex; justify-content: space-between; align-items: center; padding-top: 2rem; font-size: 0.8rem; color: #666; }
  .social-icons { display: flex; gap: 1.5rem; }
  .social-icons a { color: #000; font-size: 1.2rem; }
  .footer-certifications { display: flex; align-items: center; gap: 2rem; }
  .footer-certifications img { height: 40px; filter: grayscale(100%); }

  /* --- RESPONSIVE --- */
  @media (max-width: 900px) {
    nav { padding: 2rem; }
    .hero-text-container { left: 2rem; top: 150px; max-width: 100%; }
    .btn-discover { top: auto; bottom: 4rem; right: auto; left: 2rem; font-size: 1rem; } 
    .stats { flex-direction: column; gap: 3rem; }
    .model-nav-bar { left: 2rem; right: 2rem; flex-direction: column; align-items: flex-start; gap: 1rem; top: 2rem; border-bottom: none; }
    .nav-tabs { overflow-x: auto; width: 100%; padding-bottom: 10px; border-bottom: 1px solid rgba(255,255,255,0.2); }
    .model-discover-btn { display: none; }
    .model-text-content { left: 2rem; top: 30%; }
    .big-headline { font-size: 2.5rem; }
    footer { padding: 4rem 2rem; }
    .footer-top { flex-direction: column; gap: 3rem; }
    .footer-headline h2 { font-size: 3rem; }
    .footer-links-container { flex-wrap: wrap; gap: 2rem; }
    .footer-bottom { flex-direction: column-reverse; gap: 2rem; text-align: center; }
    .innovations-section { padding: 4rem 2rem; }
    .innovations-header { flex-direction: column; gap: 2rem; }
    .innovations-title { font-size: 3rem; text-align: left; }
    .innovations-content { flex-direction: column-reverse; gap: 3rem; }
    .innovations-text-block { max-width: 100%; }
  }

  /* --- CONTACT MODAL STYLES --- */
  .modal { display: flex; position: fixed; z-index: 3000; left: 0; top: 0; width: 100%; height: 100%; background-color: rgba(0, 0, 0, 0.8); backdrop-filter: blur(5px); justify-content: center; align-items: center; }
  .modal-content { background-color: #111; border: 1px solid #333; padding: 3rem; width: 90%; max-width: 500px; position: relative; text-align: left; box-shadow: 0 10px 30px rgba(0,0,0,0.5); }
  .close-modal { position: absolute; top: 15px; right: 20px; color: #aaa; font-size: 28px; font-weight: bold; cursor: pointer; }
  .close-modal:hover { color: #fff; }
  .modal h2 { font-family: "Orbitron", sans-serif; font-size: 2rem; margin-bottom: 1rem; color: #fff; }
  .modal p { color: #888; margin-bottom: 2rem; }
  .form-group { margin-bottom: 1.5rem; }
  .form-group label { display: block; margin-bottom: 0.5rem; font-size: 0.9rem; color: #ccc; }
  .form-group input { width: 100%; padding: 10px; background: #222; border: 1px solid #444; color: white; font-family: "Inter", sans-serif; }
  .form-group input:focus { outline: none; border-color: #fff; }
  .error-msg { color: #e74c3c; font-size: 0.8rem; display: none; margin-top: 5px; }
  .form-group.error input { border-color: #e74c3c; }
  .form-group.error .error-msg { display: block; }
  .submit-btn { background-color: #fff; color: #000; border: none; padding: 10px 20px; cursor: pointer; font-weight: 600; text-transform: uppercase; width: 100%; transition: background 0.3s; }
  .submit-btn:hover { background-color: #ccc; }
`;

const modelData = {
  'gemera': { text: "WORLDS FIRST<br/>MEGA GT FOR FOUR", img: "images/KenoZache_IMG_9478.jpg" },
  'attack': { text: "THE ULTIMATE<br/>TRACK WEAPON", img: "images/KenoZache_IMG_0577.jpg" },
  'absolut': { text: "THE FASTEST<br/>KOENIGSEGG EVER", img: "images/Koenigsegg Jesko Absolut Header V3.png" },
  'cc850': { text: "THE REIMAGINED<br/>TIMELESS CLASSIC", img: "images/CC850_IMG_0926.jpg" }
};

export default function App() {
  // Navigation State
  const [isNavHidden, setIsNavHidden] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Models State
  const [activeModel, setActiveModel] = useState('gemera');
  const [textVisible, setTextVisible] = useState(true);

  // Modal & Form State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [formErrors, setFormErrors] = useState({ name: '', email: '' });

  // Refs for Scroll Tracking
  const heroRef = useRef(null);
  const modelsRef = useRef(null);
  const statsRef = useRef(null);
  const innovationsRef = useRef(null);

  // Load Google Fonts & FontAwesome dynamically to avoid index.html edits
  useEffect(() => {
    const fonts = [
      "https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;800&display=swap",
      "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&display=swap",
      "https://fonts.googleapis.com/css2?family=Orbitron:wght@400..900&display=swap",
      "https://fonts.googleapis.com/css2?family=Michroma&display=swap",
      "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
    ];
    fonts.forEach(href => {
      const link = document.createElement('link');
      link.href = href;
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    });
  }, []);

  // Scroll logic for Navbar & Active Sections
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      // Hide/Show Navbar
      if (window.scrollY > lastScrollY && window.scrollY > 50) {
        setIsNavHidden(true);
      } else {
        setIsNavHidden(false);
      }
      lastScrollY = window.scrollY;

      // Highlight Active Section
      const sections = [
        { id: 'hero', ref: heroRef },
        { id: 'models', ref: modelsRef },
        { id: 'stats', ref: statsRef },
        { id: 'innovations', ref: innovationsRef }
      ];

      sections.forEach(({ id, ref }) => {
        if (ref.current) {
          const { top, bottom } = ref.current.getBoundingClientRect();
          const triggerPoint = window.innerHeight / 3;
          if (top <= triggerPoint && bottom >= triggerPoint) {
            setActiveSection(id);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Initialize Active Model from LocalStorage
  useEffect(() => {
    const savedModel = localStorage.getItem('selectedModel');
    if (savedModel && modelData[savedModel]) {
      setActiveModel(savedModel);
    }
  }, []);

  // Handle Model Switch
  const switchModel = (modelId) => {
    setTextVisible(false); // trigger fade out
    setActiveModel(modelId);
    localStorage.setItem('selectedModel', modelId);
    setTimeout(() => {
      setTextVisible(true); // trigger fade in
    }, 400);
  };

  // Form Validation & Submission
  const handleFormSubmit = (e) => {
    e.preventDefault();
    let isValid = true;
    const errors = { name: '', email: '' };

    if (!formData.name.trim()) {
      errors.name = 'Name is required';
      isValid = false;
    }

    const emailRegex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    if (!emailRegex.test(String(formData.email).toLowerCase())) {
      errors.email = 'Please enter a valid email';
      isValid = false;
    }

    setFormErrors(errors);

    if (isValid) {
      alert(`Thank you, ${formData.name}! We will contact you shortly.`);
      setIsModalOpen(false);
      setFormData({ name: '', email: '' });
    }
  };

  const handleLinkClick = () => setIsMenuOpen(false);

  return (
    <>
      <style>{globalStyles}</style>

      {/* OVERLAY MENU */}
      <div className={`nav-overlay ${isMenuOpen ? 'open' : ''}`}>
        <ul>
          <li><a href="#hero" className={activeSection === 'hero' ? 'active-link' : ''} onClick={handleLinkClick}>Home</a></li>
          <li><a href="#models" className={activeSection === 'models' ? 'active-link' : ''} onClick={handleLinkClick}>Megacars</a></li>
          <li><a href="#stats" className={activeSection === 'stats' ? 'active-link' : ''} onClick={handleLinkClick}>Technology</a></li>
          <li><a href="#innovations" className={activeSection === 'innovations' ? 'active-link' : ''} onClick={handleLinkClick}>Innovation</a></li>
          <li><a href="#" onClick={(e) => { e.preventDefault(); setIsModalOpen(true); handleLinkClick(); }}>Contact</a></li>
        </ul>
      </div>

      {/* NAVBAR */}
      <nav className={isNavHidden ? 'nav-hidden' : ''}>
        <div className="logo">
          <img height="40" src="images/logo.svg" alt="Koenigsegg Logo" />
        </div>
        <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header id="hero" className="hero section" ref={heroRef}>
        <div className="hero-text-container">
          <img height="80" src="https://koenigsegg-cdn-g7eehhd6f0ewcaff.z02.azurefd.net/drupal/2025-06/KG14%20LOGO%20WH.svg" alt="Koenigsegg Logo Text" />
        </div>
        <a href="#models" className="btn-discover">
          Discover <span className="arrow-icon">→</span>
        </a>
      </header>

      {/* MODELS SECTION */}
      <section id="models" className="models-feature section" ref={modelsRef}>
        {Object.entries(modelData).map(([key, data]) => (
          <img 
            key={key} 
            src={data.img} 
            className={`model-bg ${activeModel === key ? 'active' : ''}`} 
            alt={key} 
          />
        ))}

        <div className="models-overlay"></div>

        <div className="model-nav-bar">
          <div className="nav-tabs">
            {Object.keys(modelData).map((key) => (
              <button 
                key={key}
                className={`tab-btn ${activeModel === key ? 'active' : ''}`} 
                onClick={() => switchModel(key)}
              >
                {key === 'attack' ? 'Jesko Attack' : key === 'absolut' ? 'Jesko Absolut' : key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </div>
          <a href="#" className="model-discover-btn" onClick={(e) => e.preventDefault()}>
            Discover more <span>→</span>
          </a>
        </div>

        <div className="model-text-content">
          <h2 
            className={`big-headline ${textVisible ? 'active' : ''}`} 
            dangerouslySetInnerHTML={{ __html: modelData[activeModel].text }} 
          />
        </div>
      </section>

      {/* STATS SECTION */}
      <section id="stats" className="stats section" ref={statsRef}>
        <div className="stat-item">
          <h3>1600+</h3>
          <p>Horsepower (E85)</p>
        </div>
        <div className="stat-item">
          <h3>0.278</h3>
          <p>Drag Coefficient</p>
        </div>
        <div className="stat-item">
          <h3>9</h3>
          <p>LST Gears</p>
        </div>
      </section>

      {/* INNOVATIONS SECTION */}
      <section id="innovations" className="innovations-section section" ref={innovationsRef}>
        <div className="innovations-header">
          <div className="sub-label">TECHNOLOGICAL<br/>ACHIEVEMENTS</div>
          <h2 className="innovations-title">IN-HOUSE<br/>INNOVATIONS</h2>
        </div>

        <div className="innovations-content">
          <div className="innovations-text-block">
            <p>Staying ahead of the curve in a very competitive e-mobility landscape in true Koenigsegg fashion, we are offering our ground-breaking components to visionary clientele. Sharing this technology enables Koenigsegg to have a positive impact on CO2 reduction.</p>
            <a href="#" className="innovations-btn" onClick={(e) => e.preventDefault()}>
              Discover our solutions <span>→</span>
            </a>
          </div>
          <div className="innovations-image-block">
            <img src="images/engine.png" alt="Koenigsegg E-Motor Components" />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="footer" className="section">
        <div className="footer-top">
          <div className="footer-headline">
            <h2>THE SHOW MUST GO ON</h2>
            <div className="social-icons">
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-youtube"></i></a>
              <a href="#"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>

          <div className="footer-links-container">
            <div className="footer-column">
              <ul>
                <li><a href="#models">Megacars</a></li>
                <li><a href="#stats">Technology</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">History</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <ul>
                <li><a href="#">Dealer locator</a></li>
                <li><a href="#">Shop</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); setIsModalOpen(true); }}>Contact</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <ul>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Press</a></li>
                <li><a href="#">Factory tours</a></li>
              </ul>
            </div>
          </div>
          
          <div className="footer-certifications">
            <img src="images/key.svg" alt="ISO 9001" />
            <img src="images/logo.svg" alt="Koenigsegg Shield" style={{ height: '50px' }} />
          </div>
        </div>

        <div className="footer-bottom">
          <p>Copyright © since 1994 - Koenigsegg Automotive AB</p>
          <div className="footer-legal-links">
            <a href="#" style={{ color: '#666', marginRight: '20px' }}>Sitemap</a>
            <a href="#" style={{ color: '#666', marginRight: '20px' }}>Cookie Policy</a>
            <a href="#" style={{ color: '#666', marginRight: '20px' }}>Legal Links</a>
            <a href="#" style={{ color: '#666' }}>Investor relations</a>
          </div>
        </div>
      </footer>

      {/* CONTACT MODAL */}
      {isModalOpen && (
        <div className="modal" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close-modal" onClick={() => setIsModalOpen(false)}>&times;</span>
            <h2>Contact Us</h2>
            <p>Interested in a Megacar? Leave your details below.</p>
            <form onSubmit={handleFormSubmit}>
              <div className={`form-group ${formErrors.name ? 'error' : ''}`}>
                <label htmlFor="name">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  placeholder="Your Name" 
                />
                <small className="error-msg">{formErrors.name}</small>
              </div>
              <div className={`form-group ${formErrors.email ? 'error' : ''}`}>
                <label htmlFor="email">Email</label>
                <input 
                  type="text" 
                  id="email" 
                  value={formData.email} 
                  onChange={(e) => setFormData({...formData, email: e.target.value})} 
                  placeholder="Your Email" 
                />
                <small className="error-msg">{formErrors.email}</small>
              </div>
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}