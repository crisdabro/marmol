import React from 'react';
import { Link } from 'react-router-dom';
import { WhatsAppOutlined, PhoneOutlined, MailOutlined, EnvironmentOutlined } from '@ant-design/icons';
import { BRAND } from '../constants';

function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.grid}>
          <div style={styles.col}>
            <h3 style={styles.brandName}>{BRAND.name}</h3>
            <p style={styles.description}>
              Encimeras de mármol a medida para cocinas y baños.
              Calidad, precisión y elegancia en cada proyecto.
            </p>
          </div>

          <div style={styles.col}>
            <h4 style={styles.colTitle}>Navegación</h4>
            <Link to="/" style={styles.link}>Inicio</Link>
            <Link to="/materiales" style={styles.link}>Materiales</Link>
            <Link to="/presupuesto" style={styles.link}>Presupuesto</Link>
            <Link to="/contacto" style={styles.link}>Contacto</Link>
          </div>

          <div style={styles.col}>
            <h4 style={styles.colTitle}>Contacto</h4>
            <a href={`tel:${BRAND.phone}`} style={styles.link}>
              <PhoneOutlined /> {BRAND.phone}
            </a>
            <a href={`https://wa.me/${BRAND.whatsapp}`} style={styles.link} target="_blank" rel="noopener noreferrer">
              <WhatsAppOutlined /> WhatsApp
            </a>
            <a href={`mailto:${BRAND.email}`} style={styles.link}>
              <MailOutlined /> {BRAND.email}
            </a>
            <span style={styles.link}>
              <EnvironmentOutlined /> {BRAND.address}
            </span>
          </div>
        </div>

        <div style={styles.bottom}>
          <p style={styles.copyright}>
            © {new Date().getFullYear()} {BRAND.name}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: '#2C2C2C',
    color: '#ccc',
    padding: '64px 24px 32px',
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: 48,
    marginBottom: 48,
  },
  col: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  brandName: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 22,
    color: '#fff',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 1.6,
    color: '#999',
  },
  colTitle: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 16,
    color: '#fff',
    marginBottom: 4,
  },
  link: {
    color: '#999',
    textDecoration: 'none',
    fontSize: 14,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    transition: 'color 0.2s',
  },
  bottom: {
    borderTop: '1px solid #444',
    paddingTop: 24,
    textAlign: 'center',
  },
  copyright: {
    fontSize: 13,
    color: '#666',
  },
};

export default Footer;
