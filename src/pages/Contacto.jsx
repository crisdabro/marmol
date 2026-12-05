import React, { useState } from 'react';
import { Form, Input, Button, Row, Col, Card, message, Result } from 'antd';
import {
  PhoneOutlined,
  WhatsAppOutlined,
  MailOutlined,
  EnvironmentOutlined,
} from '@ant-design/icons';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { BRAND } from '../constants';

const { TextArea } = Input;

function Contacto() {
  const [form] = Form.useForm();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      await addDoc(collection(db, 'contacto'), {
        nombre: values.nombre,
        email: values.email,
        mensaje: values.mensaje,
        createdAt: serverTimestamp(),
      });
      setSubmitted(true);
    } catch (err) {
      message.error('Error al enviar. Inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section">
      <h1 className="section-title">Contacto</h1>
      <p className="section-subtitle">
        ¿Tienes alguna duda? Escríbenos y te respondemos lo antes posible.
      </p>

      <Row gutter={[48, 32]} justify="center" style={{ maxWidth: 900, margin: '0 auto' }}>
        <Col xs={24} md={10}>
          <div style={styles.info}>
            <h3 style={styles.infoTitle}>Información de contacto</h3>

            <a href={`tel:${BRAND.phone}`} style={styles.infoItem}>
              <PhoneOutlined style={styles.infoIcon} />
              <span>{BRAND.phone}</span>
            </a>

            <a
              href={`https://wa.me/${BRAND.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.infoItem}
            >
              <WhatsAppOutlined style={styles.infoIcon} />
              <span>WhatsApp</span>
            </a>

            <a href={`mailto:${BRAND.email}`} style={styles.infoItem}>
              <MailOutlined style={styles.infoIcon} />
              <span>{BRAND.email}</span>
            </a>

            <div style={styles.infoItem}>
              <EnvironmentOutlined style={styles.infoIcon} />
              <span>{BRAND.address}</span>
            </div>
          </div>
        </Col>

        <Col xs={24} md={14}>
          {submitted ? (
            <Result
              status="success"
              title="Mensaje enviado"
              subTitle="Te responderemos lo antes posible."
            />
          ) : (
            <Card style={{ border: '1px solid #E8E4DF' }}>
              <Form form={form} layout="vertical" onFinish={handleSubmit} size="large">
                <Form.Item
                  name="nombre"
                  label="Nombre"
                  rules={[{ required: true, message: 'Tu nombre' }]}
                >
                  <Input placeholder="Nombre y apellidos" />
                </Form.Item>

                <Form.Item
                  name="email"
                  label="Email"
                  rules={[{ required: true, type: 'email', message: 'Email válido' }]}
                >
                  <Input placeholder="tu@email.com" />
                </Form.Item>

                <Form.Item
                  name="mensaje"
                  label="Mensaje"
                  rules={[{ required: true, message: 'Escribe tu mensaje' }]}
                >
                  <TextArea rows={5} placeholder="¿En qué podemos ayudarte?" />
                </Form.Item>

                <Form.Item>
                  <Button type="primary" htmlType="submit" block loading={loading}>
                    Enviar mensaje
                  </Button>
                </Form.Item>
              </Form>
            </Card>
          )}
        </Col>
      </Row>
    </div>
  );
}

const styles = {
  info: {
    paddingTop: 16,
  },
  infoTitle: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 22,
    marginBottom: 24,
    color: '#2C2C2C',
  },
  infoItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
    color: '#555',
    textDecoration: 'none',
    fontSize: 15,
  },
  infoIcon: {
    fontSize: 20,
    color: '#8B7355',
  },
};

export default Contacto;
