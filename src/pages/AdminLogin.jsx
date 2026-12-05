import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, message } from 'antd';
import { GoogleOutlined } from '@ant-design/icons';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../firebase';

function AdminLogin() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
      navigate('/admin');
    } catch (err) {
      message.error('Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      <Card style={styles.card}>
        <h2 style={styles.title}>Panel de Administración</h2>
        <p style={styles.subtitle}>Inicia sesión para ver las solicitudes</p>
        <Button
          type="primary"
          icon={<GoogleOutlined />}
          size="large"
          block
          loading={loading}
          onClick={handleLogin}
        >
          Iniciar sesión con Google
        </Button>
      </Card>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f5f5f0',
    padding: 24,
  },
  card: {
    maxWidth: 400,
    width: '100%',
    textAlign: 'center',
    border: '1px solid #E8E4DF',
  },
  title: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 24,
    marginBottom: 8,
  },
  subtitle: {
    color: '#888',
    marginBottom: 24,
  },
};

export default AdminLogin;
