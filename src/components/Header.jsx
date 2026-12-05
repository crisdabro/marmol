import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button, Drawer } from 'antd';
import { MenuOutlined, WhatsAppOutlined } from '@ant-design/icons';
import { BRAND } from '../constants';

const NAV_ITEMS = [
  { path: '/', label: 'Inicio' },
  { path: '/materiales', label: 'Materiales' },
  { path: '/presupuesto', label: 'Presupuesto' },
  { path: '/contacto', label: 'Contacto' },
];

function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo}>
          <span style={styles.logoText}>{BRAND.name}</span>
        </Link>

        <nav className="header-nav" style={styles.nav}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                ...styles.navLink,
                ...(location.pathname === item.path ? styles.navLinkActive : {}),
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions" style={styles.actions}>
          <a
            href={`https://wa.me/${BRAND.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            style={styles.whatsapp}
          >
            <WhatsAppOutlined /> WhatsApp
          </a>
          <Link to="/presupuesto">
            <Button type="primary" size="large">
              Solicitar Presupuesto
            </Button>
          </Link>
        </div>

        <Button
          className="header-menu-btn"
          type="text"
          icon={<MenuOutlined />}
          onClick={() => setDrawerOpen(true)}
          style={styles.menuButton}
        />

        <Drawer
          title={BRAND.name}
          placement="right"
          onClose={() => setDrawerOpen(false)}
          open={drawerOpen}
        >
          <div style={styles.drawerNav}>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                style={styles.drawerLink}
                onClick={() => setDrawerOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/presupuesto" onClick={() => setDrawerOpen(false)}>
              <Button type="primary" block size="large" style={{ marginTop: 16 }}>
                Solicitar Presupuesto
              </Button>
            </Link>
          </div>
        </Drawer>
      </div>
    </header>
  );
}

const styles = {
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: 'rgba(250, 250, 248, 0.95)',
    backdropFilter: 'blur(8px)',
    borderBottom: '1px solid #E8E4DF',
    padding: '0 24px',
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 72,
  },
  logo: {
    textDecoration: 'none',
  },
  logoText: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 24,
    fontWeight: 600,
    color: '#2C2C2C',
  },
  nav: {
    display: 'flex',
    gap: 32,
    '@media (max-width: 768px)': { display: 'none' },
  },
  navLink: {
    textDecoration: 'none',
    color: '#666',
    fontSize: 15,
    fontWeight: 500,
    transition: 'color 0.2s',
  },
  navLinkActive: {
    color: '#8B7355',
    fontWeight: 600,
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
  },
  whatsapp: {
    color: '#25D366',
    textDecoration: 'none',
    fontSize: 14,
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  menuButton: {
    display: 'none',
    fontSize: 20,
  },
  drawerNav: {
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  },
  drawerLink: {
    textDecoration: 'none',
    color: '#2C2C2C',
    fontSize: 18,
    fontWeight: 500,
    padding: '8px 0',
    borderBottom: '1px solid #f0f0f0',
  },
};

export default Header;
