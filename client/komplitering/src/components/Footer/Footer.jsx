import footerItems from "./FooterIcon"; // importerar data
import Dropdown from 'react-bootstrap/Dropdown';
import "./Footer.css";

function Footer() {
  return (
    <>
      <footer>
        <div className="footer-container">
          {footerItems.map((item, index) => (
            <div key={index} className="footer-icon-holder">
              <img src={item.icon} className="footer-icon" alt={item.text} />
              <span className="footer-text">{item.text}</span>
            </div>
          ))}
        </div>
        <div className="dropdown-container">
          <div className="dropdown-column">
          </div>
        </div>

            <div className="accordion">
      <details className="accordion-item">
        <summary className="accordion-header">Shopping</summary>
        <div className="accordion-content">
          <p>Vinterjackor</p>
          <p>Pufferjackor</p>
          <p>Kappa</p>
          <p>Trenchcoats</p>
        </div>
      </details>

      <details className="accordion-item">
        <summary className="accordion-header">Mina Sidor</summary>
        <div className="accordion-content">
          <p>Mina Ordrar</p>
          <p>Mitt Konto</p>
        </div>
      </details>

      <details className="accordion-item">
        <summary className="accordion-header">Kundtjänst</summary>
        <div className="accordion-content">
          <p>Returnpolicy</p>
          <p>Intergritetesplicy</p>
        </div>
      </details>
    </div>

                  <div className="footer-menu">
      <div className="menu-column">
        <h3>Shopping</h3>
        <ul>
          <li>Vinterjackor</li>
          <li>Pufferjackor</li>
          <li>Kappa</li>
          <li>Trenchcoats</li>
        </ul>
      </div>
      <div className="menu-column">
        <h3>Mina Sidor</h3>
        <ul>
          <li>Mina Ordrar</li>
          <li>Mitt Konto</li>
        </ul>
      </div>
      <div className="menu-column">
        <h3>Kundtjänst</h3>
        <ul>
          <li>Returnpolicy</li>
          <li>Intergritetesplicy</li>
        </ul>
      </div>
    </div>

        <span className="footer-span">&copy; 2024 Komplitering AB. Alla rättigheter förbehållna.</span>


    
      </footer>

      
    </>



  );
}

export default Footer;