import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Row, Col, Card } from 'antd';
import {
  FileTextOutlined,
  PhoneOutlined,
  ColumnWidthOutlined,
  ToolOutlined,
  WhatsAppOutlined,
  ArrowRightOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import MaterialCard from '../components/MaterialCard';
import { MATERIALS, INSPIRATION_IMAGES, PROCESS_STEPS, BRAND } from '../constants';

const ICON_MAP = {
  FileTextOutlined: <FileTextOutlined />,
  PhoneOutlined: <PhoneOutlined />,
  ColumnWidthOutlined: <ColumnWidthOutlined />,
  ToolOutlined: <ToolOutlined />,
};

function Home() {
  return (
    <div>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroOverlay} />
        <motion.div
          style={styles.heroContent}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 style={styles.heroTitle}>Encimeras de Mármol a Medida</h1>
          <p style={styles.heroSubtitle}>
            Cocinas y baños con la elegancia del mármol natural.
            Medimos, fabricamos e instalamos a tu medida.
          </p>
          <div style={styles.heroButtons}>
            <Link to="/presupuesto">
              <Button type="primary" size="large" style={styles.heroCta}>
                Solicitar Presupuesto Gratis
              </Button>
            </Link>
            <Link to="/materiales">
              <Button size="large" ghost style={styles.heroSecondary}>
                Ver Materiales
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Materials */}
      <section className="section">
        <h2 className="section-title">Nuestros Materiales</h2>
        <p className="section-subtitle">
          Selección de los mejores mármoles para tu cocina o baño
        </p>
        <Row gutter={[24, 24]}>
          {MATERIALS.slice(0, 6).map((mat) => (
            <Col xs={24} sm={12} md={8} key={mat.id}>
              <Link to="/materiales" style={{ textDecoration: 'none' }}>
                <MaterialCard material={mat} />
              </Link>
            </Col>
          ))}
        </Row>
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <Link to="/materiales">
            <Button size="large" type="default">
              Ver todos los materiales <ArrowRightOutlined />
            </Button>
          </Link>
        </div>
      </section>

      {/* Inspiration Gallery */}
      <section style={styles.inspirationSection}>
        <div className="section" style={{ padding: '80px 24px' }}>
          <h2 className="section-title" style={{ color: '#fff' }}>Inspiración</h2>
          <p className="section-subtitle" style={{ color: '#ccc' }}>
            Así queda el mármol en cocinas y baños reales
          </p>
          <Row gutter={[16, 16]}>
            {INSPIRATION_IMAGES.map((img) => (
              <Col xs={24} sm={12} md={8} key={img.id}>
                <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
                  <div style={styles.inspirationCard}>
                    <img
                      src={img.image}
                      alt={img.title}
                      style={styles.inspirationImage}
                      loading="lazy"
                    />
                    <div style={styles.inspirationOverlay}>
                      <span style={styles.inspirationTitle}>{img.title}</span>
                      <span style={styles.inspirationMaterial}>{img.material}</span>
                    </div>
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Process */}
      <section className="section">
        <h2 className="section-title">¿Cómo funciona?</h2>
        <p className="section-subtitle">
          4 pasos sencillos para tener tu encimera ideal
        </p>
        <Row gutter={[32, 32]}>
          {PROCESS_STEPS.map((step) => (
            <Col xs={24} sm={12} md={6} key={step.step}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: step.step * 0.15 }}
              >
                <Card style={styles.processCard}>
                  <div style={styles.processIcon}>
                    {ICON_MAP[step.icon]}
                  </div>
                  <div style={styles.processStep}>Paso {step.step}</div>
                  <h3 style={styles.processTitle}>{step.title}</h3>
                  <p style={styles.processDesc}>{step.description}</p>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </section>

      {/* Final CTA */}
      <section style={styles.ctaSection}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={styles.ctaContent}
        >
          <h2 style={styles.ctaTitle}>¿Listo para transformar tu cocina?</h2>
          <p style={styles.ctaSubtitle}>
            Solicita tu presupuesto sin compromiso. Te respondemos en menos de 48 horas.
          </p>
          <div style={styles.ctaButtons}>
            <Link to="/presupuesto">
              <Button type="primary" size="large" style={styles.ctaBtn}>
                Solicitar Presupuesto
              </Button>
            </Link>
            <a
              href={`https://wa.me/${BRAND.whatsapp}?text=Hola, me gustaría solicitar un presupuesto para una encimera de mármol.`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="large" icon={<WhatsAppOutlined />} style={styles.whatsappBtn}>
                Contactar por WhatsApp
              </Button>
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

const styles = {
  hero: {
    position: 'relative',
    height: '85vh',
    minHeight: 500,
    maxHeight: 800,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundImage: 'url(https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&h=900&fit=crop)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  },
  heroOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.6))',
  },
  heroContent: {
    position: 'relative',
    textAlign: 'center',
    padding: '0 24px',
    maxWidth: 700,
  },
  heroTitle: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 52,
    color: '#fff',
    marginBottom: 20,
    lineHeight: 1.15,
  },
  heroSubtitle: {
    fontSize: 19,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 36,
    lineHeight: 1.6,
  },
  heroButtons: {
    display: 'flex',
    gap: 16,
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  heroCta: {
    height: 50,
    fontSize: 16,
    padding: '0 32px',
  },
  heroSecondary: {
    height: 50,
    fontSize: 16,
    padding: '0 32px',
    color: '#fff',
    borderColor: '#fff',
  },
  inspirationSection: {
    background: '#2C2C2C',
  },
  inspirationCard: {
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
    height: 240,
    cursor: 'pointer',
  },
  inspirationImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  inspirationOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: '40px 16px 16px',
    background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
    display: 'flex',
    flexDirection: 'column',
  },
  inspirationTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 600,
  },
  inspirationMaterial: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 13,
  },
  processCard: {
    textAlign: 'center',
    height: '100%',
    border: '1px solid #E8E4DF',
  },
  processIcon: {
    fontSize: 36,
    color: '#8B7355',
    marginBottom: 16,
  },
  processStep: {
    fontSize: 12,
    color: '#8B7355',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  processTitle: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 18,
    marginBottom: 8,
    color: '#2C2C2C',
  },
  processDesc: {
    fontSize: 14,
    color: '#888',
    lineHeight: 1.5,
    margin: 0,
  },
  ctaSection: {
    background: 'linear-gradient(135deg, #8B7355 0%, #6B5540 100%)',
    padding: '80px 24px',
  },
  ctaContent: {
    maxWidth: 600,
    margin: '0 auto',
    textAlign: 'center',
  },
  ctaTitle: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 36,
    color: '#fff',
    marginBottom: 16,
  },
  ctaSubtitle: {
    fontSize: 17,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 32,
    lineHeight: 1.6,
  },
  ctaButtons: {
    display: 'flex',
    gap: 16,
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  ctaBtn: {
    height: 50,
    fontSize: 16,
    padding: '0 32px',
    background: '#fff',
    color: '#8B7355',
    borderColor: '#fff',
  },
  whatsappBtn: {
    height: 50,
    fontSize: 16,
    padding: '0 24px',
    background: '#25D366',
    color: '#fff',
    borderColor: '#25D366',
  },
};

export default Home;
