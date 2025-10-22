class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          background: #2c2c2c;
          color: #ffffff;
          padding: 50px 0 20px;
          margin-top: auto;
        }
        
        .container {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 15px;
        }
        
        .footer-content {
          display: flex;
          justify-content: space-between;
          margin-bottom: 40px;
        }
        
        .footer-logo {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          color: #d4af37;
          margin-bottom: 15px;
        }
        
        .footer-about {
          flex: 2;
        }
        
        .footer-links {
          flex: 1;
        }
        
        .footer-links h3, .footer-social h3 {
          font-size: 1.2rem;
          margin-bottom: 20px;
          position: relative;
        }
        
        .footer-links h3::after, .footer-social h3::after {
          content: '';
          position: absolute;
          width: 30px;
          height: 2px;
          background-color: #d4af37;
          bottom: -8px;
          left: 0;
        }
        
        .footer-links ul {
          list-style: none;
        }
        
        .footer-links li {
          margin-bottom: 10px;
        }
        
        .footer-links a {
          color: #e8e0d5;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        
        .footer-links a:hover {
          color: #d4af37;
        }
        
        .footer-social {
          flex: 1;
        }
        
        .social-icons {
          display: flex;
          gap: 15px;
        }
        
        .social-icons a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background-color: rgba(255, 255, 255, 0.1);
          color: #ffffff;
          border-radius: 50%;
          transition: all 0.3s ease;
        }
        
        .social-icons a:hover {
          background-color: #d4af37;
          transform: translateY(-3px);
        }
        
        .copyright {
          text-align: center;
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.7);
        }
        
        @media (max-width: 768px) {
          .footer-content {
            flex-direction: column;
            gap: 30px;
        }
      </style>
      <footer>
        <div class="container">
          <div class="footer-content">
            <div class="footer-about">
              <div class="footer-logo">Brioch'Art</div>
              <p>L'art gourmand, signé Brioch'Art. Découvrez un univers où la pâtisserie rencontre l'art, créant des expériences gustatives uniques et mémorables.</p>
            </div>
            <div class="footer-links">
              <h3>Liens rapides</h3>
              <ul>
                <li><a href="#accueil">Accueil</a></li>
                <li><a href="#apropos">À propos</a></li>
                <li><a href="#galerie">Galerie</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div class="footer-social">
              <h3>Réseaux sociaux</h3>
              <div class="social-icons">
                <a href="#"><i class="fab fa-instagram"></i></a>
                <a href="#"><i class="fab fa-facebook-f"></i></a>
                <a href="#"><i class="fab fa-pinterest-p"></i></a>
              </div>
            </div>
          </div>
          <div class="copyright">
            <p>&copy; 2025Brioch'Art. Tous droits réservés.</p>
            </div>
          </div>
        </footer>
    `;
  }
}

customElements.define('custom-footer', CustomFooter);