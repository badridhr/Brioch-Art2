class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          transition: all 0.3s ease;
        }
        
        nav {
          background: rgba(255, 255, 255, 0.95);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          padding: 15px 0;
          transition: all 0.3s ease;
        }
        
        .container {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 15px;
        }
        
        .header-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .logo {
          height: 50px;
          display: flex;
          align-items: center;
        }
        
        .logo-text {
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          color: #d4af37;
          font-weight: 700;
          letter-spacing: 1px;
        }
        
        .nav-links {
          display: flex;
          list-style: none;
        }
        
        .nav-links li {
          margin-left: 30px;
        }
        
        .nav-links a {
          text-decoration: none;
          color: #2c2c2c;
          font-weight: 500;
          transition: color 0.3s ease;
          position: relative;
        }
        
        .nav-links a:hover {
          color: #d4af37;
        }
        
        .nav-links a::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -5px;
          left: 0;
          background-color: #d4af37;
          transition: width 0.3s ease;
        }
        
        .nav-links a:hover::after {
          width: 100%;
        }
        
        .mobile-menu {
          display: none;
          font-size: 1.5rem;
          cursor: pointer;
        }
        
        @media (max-width: 768px) {
          .nav-links {
            position: fixed;
            top: 70px;
            left: -100%;
            width: 80%;
            height: calc(100vh - 70px);
            background-color: #ffffff;
            flex-direction: column;
            align-items: center;
            padding-top: 50px;
            transition: left 0.3s ease;
            box-shadow: 5px 0 15px rgba(0, 0, 0, 0.1);
          }
          
          .nav-links.active {
            left: 0;
          }
          
          .nav-links li {
            margin: 0 0 30px 0;
          }
          
          .mobile-menu {
            display: block;
          }
        }
      </style>
      <nav>
        <div class="container header-container">
          <div class="logo">
            <span class="logo-text">Brioch'Art</span>
        </div>
        <div class="mobile-menu">
          <i class="fas fa-bars"></i>
        </div>
        <ul class="nav-links">
          <li><a href="#accueil">Accueil</a></li>
          <li><a href="#apropos">À propos</a></li>
          <li><a href="#galerie">Galerie</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    `;
    
    // Add mobile menu functionality
    const mobileMenu = this.shadowRoot.querySelector('.mobile-menu');
    const navLinks = this.shadowRoot.querySelector('.nav-links');
    
    mobileMenu.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }
}

customElements.define('custom-navbar', CustomNavbar);