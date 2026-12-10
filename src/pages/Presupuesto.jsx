import React, { useState } from 'react';
import { Button, Card, Form, Input, Select, Radio, Upload, message, Result, Row, Col, Divider } from 'antd';
import {
  CheckCircleOutlined,
  UploadOutlined,
  BulbOutlined,
  ToolOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../firebase';

const { TextArea } = Input;
const { Option } = Select;

function Presupuesto() {
  const [mode, setMode] = useState(null); // 'experto' | 'explorador'
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formExperto] = Form.useForm();
  const [formExplorador] = Form.useForm();

  const uploadFile = async (file) => {
    try {
      const fileRef = ref(storage, `presupuestos/${Date.now()}_${file.name}`);
      await uploadBytes(fileRef, file);
      return getDownloadURL(fileRef);
    } catch (err) {
      console.warn('File upload failed, continuing without attachment:', err);
      message.warning('No se pudo subir el archivo, pero tu solicitud se enviará igualmente.');
      return null;
    }
  };

  const handleSubmitExperto = async (values) => {
    setLoading(true);
    try {
      let archivoUrl = null;
      if (values.archivo?.fileList?.[0]?.originFileObj) {
        archivoUrl = await uploadFile(values.archivo.fileList[0].originFileObj);
      }

      await addDoc(collection(db, 'presupuestos'), {
        tipo: 'experto',
        tipoEncimera: values.tipoEncimera,
        incluyeIsla: values.incluyeIsla,
        material: values.material,
        tipoCanto: values.tipoCanto,
        tipoFregadero: values.tipoFregadero,
        huecoVitro: values.huecoVitro,
        copete: values.copete,
        medidas: values.medidas,
        archivoUrl,
        nombre: values.nombre,
        email: values.email,
        telefono: values.telefono,
        direccion: values.direccion,
        notas: values.notas || '',
        estado: 'nueva',
        createdAt: serverTimestamp(),
      });

      setSubmitted(true);
    } catch (err) {
      message.error('Error al enviar. Inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitExplorador = async (values) => {
    setLoading(true);
    try {
      let fotoUrl = null;
      if (values.foto?.fileList?.[0]?.originFileObj) {
        fotoUrl = await uploadFile(values.foto.fileList[0].originFileObj);
      }

      await addDoc(collection(db, 'presupuestos'), {
        tipo: 'explorador',
        espacio: values.espacio,
        medidasAprox: values.medidasAprox,
        preferenciaColor: values.preferenciaColor,
        fotoUrl,
        nombre: values.nombre,
        email: values.email,
        telefono: values.telefono,
        notas: values.notas || '',
        estado: 'nueva',
        createdAt: serverTimestamp(),
      });

      setSubmitted(true);
    } catch (err) {
      message.error('Error al enviar. Inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="section" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Result
          status="success"
          title="¡Solicitud enviada!"
          subTitle="Te contactaremos en menos de 48 horas con tu presupuesto personalizado."
          extra={
            <Button type="primary" href="/">
              Volver al inicio
            </Button>
          }
        />
      </div>
    );
  }

  if (!mode) {
    return (
      <div className="section" style={{ minHeight: '70vh' }}>
        <h1 className="section-title">Solicita tu Presupuesto</h1>
        <p className="section-subtitle">
          Elige el camino que mejor se adapte a ti
        </p>

        <Row gutter={[32, 32]} justify="center" style={{ maxWidth: 800, margin: '0 auto' }}>
          <Col xs={24} md={12}>
            <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
              <Card
                hoverable
                onClick={() => setMode('experto')}
                style={styles.modeCard}
              >
                <div style={styles.modeIcon}>
                  <ToolOutlined style={{ fontSize: 48, color: '#8B7355' }} />
                </div>
                <h3 style={styles.modeTitle}>Ya sé lo que necesito</h3>
                <p style={styles.modeDesc}>
                  Tengo las medidas, sé qué material quiero y puedo proporcionar
                  todos los detalles técnicos.
                </p>
                <Button type="primary" block size="large">
                  Formulario completo
                </Button>
              </Card>
            </motion.div>
          </Col>

          <Col xs={24} md={12}>
            <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
              <Card
                hoverable
                onClick={() => setMode('explorador')}
                style={styles.modeCard}
              >
                <div style={styles.modeIcon}>
                  <BulbOutlined style={{ fontSize: 48, color: '#8B7355' }} />
                </div>
                <h3 style={styles.modeTitle}>Necesito orientación</h3>
                <p style={styles.modeDesc}>
                  Sé el espacio que tengo pero necesito ayuda para elegir
                  material, diseño y acabados.
                </p>
                <Button type="default" block size="large">
                  Formulario simplificado
                </Button>
              </Card>
            </motion.div>
          </Col>
        </Row>
      </div>
    );
  }

  if (mode === 'explorador') {
    return (
      <div className="section" style={{ maxWidth: 600, margin: '0 auto' }}>
        <Button type="link" onClick={() => setMode(null)} style={{ marginBottom: 16, padding: 0 }}>
          ← Volver a elegir
        </Button>
        <h1 className="section-title" style={{ textAlign: 'left', fontSize: 28 }}>
          Cuéntanos sobre tu espacio
        </h1>
        <p style={{ color: '#888', marginBottom: 32 }}>
          Te contactaremos con propuestas personalizadas según tus necesidades.
        </p>

        <Form
          form={formExplorador}
          layout="vertical"
          onFinish={handleSubmitExplorador}
          size="large"
        >
          <Form.Item
            name="espacio"
            label="¿Es para cocina o baño?"
            rules={[{ required: true, message: 'Selecciona una opción' }]}
          >
            <Radio.Group>
              <Radio.Button value="cocina">Cocina</Radio.Button>
              <Radio.Button value="bano">Baño</Radio.Button>
              <Radio.Button value="ambos">Ambos</Radio.Button>
            </Radio.Group>
          </Form.Item>

          <Form.Item
            name="medidasAprox"
            label="Medidas aproximadas del espacio"
            rules={[{ required: true, message: 'Indica las medidas aproximadas' }]}
          >
            <Input placeholder="Ej: 3m x 2m, cocina en L de unos 4 metros..." />
          </Form.Item>

          <Form.Item
            name="preferenciaColor"
            label="¿Tienes preferencia de color?"
          >
            <Radio.Group>
              <Radio.Button value="claro">Tonos claros</Radio.Button>
              <Radio.Button value="oscuro">Tonos oscuros</Radio.Button>
              <Radio.Button value="nosé">No estoy seguro/a</Radio.Button>
            </Radio.Group>
          </Form.Item>

          <Form.Item
            name="foto"
            label="Foto de tu espacio actual (opcional)"
          >
            <Upload beforeUpload={() => false} maxCount={1} accept="image/*">
              <Button icon={<UploadOutlined />}>Subir foto</Button>
            </Upload>
          </Form.Item>

          <Form.Item name="notas" label="¿Algo más que quieras contarnos?">
            <TextArea rows={3} placeholder="Detalles adicionales, preferencias, dudas..." />
          </Form.Item>

          <Divider>Tus datos de contacto</Divider>

          <Form.Item name="nombre" label="Nombre completo" rules={[{ required: true, message: 'Tu nombre' }]}>
            <Input placeholder="Nombre y apellidos" />
          </Form.Item>

          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email', message: 'Email válido' }]}>
                <Input placeholder="tu@email.com" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item name="telefono" label="Teléfono" rules={[{ required: true, message: 'Tu teléfono' }]}>
                <Input placeholder="+34 600 000 000" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item>
            <Button type="primary" htmlType="submit" block size="large" loading={loading}>
              Enviar solicitud
            </Button>
          </Form.Item>
        </Form>
      </div>
    );
  }

  // Formulario experto
  return (
    <div className="section" style={{ maxWidth: 700, margin: '0 auto' }}>
      <Button type="link" onClick={() => setMode(null)} style={{ marginBottom: 16, padding: 0 }}>
        ← Volver a elegir
      </Button>
      <h1 className="section-title" style={{ textAlign: 'left', fontSize: 28 }}>
        Presupuesto detallado
      </h1>
      <p style={{ color: '#888', marginBottom: 32 }}>
        Completa todos los datos y te enviaremos un presupuesto preciso en menos de 48h.
      </p>

      <Form
        form={formExperto}
        layout="vertical"
        onFinish={handleSubmitExperto}
        size="large"
      >
        <h3 style={styles.formSection}>Configuración de la encimera</h3>

        <Form.Item
          name="tipoEncimera"
          label="Forma de la encimera"
          rules={[{ required: true, message: 'Selecciona la forma' }]}
        >
          <Radio.Group>
            <Radio.Button value="recta">Recta</Radio.Button>
            <Radio.Button value="L">En L</Radio.Button>
            <Radio.Button value="U">En U</Radio.Button>
          </Radio.Group>
        </Form.Item>

        <Form.Item
          name="incluyeIsla"
          label="¿Incluye isla?"
          rules={[{ required: true, message: 'Selecciona una opción' }]}
        >
          <Radio.Group>
            <Radio.Button value="si">Sí</Radio.Button>
            <Radio.Button value="no">No</Radio.Button>
          </Radio.Group>
        </Form.Item>

        <Form.Item
          name="material"
          label="Material preferido"
          rules={[{ required: true, message: 'Selecciona un material' }]}
        >
          <Select placeholder="Selecciona un material">
            <Option value="marmol">Mármol</Option>
            <Option value="granito">Granito</Option>
            <Option value="cuarzo">Cuarzo</Option>
            <Option value="porcelanico">Porcelánico</Option>
          </Select>
        </Form.Item>

        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item
              name="tipoCanto"
              label="Tipo de canto"
              rules={[{ required: true, message: 'Selecciona el canto' }]}
            >
              <Select placeholder="Tipo de canto">
                <Option value="simple">Simple (2cm)</Option>
                <Option value="ingletado">Ingletado (4cm)</Option>
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              name="tipoFregadero"
              label="Tipo de fregadero"
              rules={[{ required: true, message: 'Selecciona el fregadero' }]}
            >
              <Select placeholder="Tipo de fregadero">
                <Option value="sobre">Sobre encimera</Option>
                <Option value="bajo">Bajo encimera</Option>
                <Option value="mismo-material">Del mismo material</Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item
              name="huecoVitro"
              label="¿Hueco para vitrocerámica?"
              rules={[{ required: true }]}
            >
              <Radio.Group>
                <Radio.Button value="si">Sí</Radio.Button>
                <Radio.Button value="no">No</Radio.Button>
              </Radio.Group>
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item name="copete" label="Copete / Aplacado">
              <Select placeholder="Selecciona">
                <Option value="copete-10">Copete hasta 10cm</Option>
                <Option value="aplacado-60">Aplacado hasta 60cm</Option>
                <Option value="aplacado-100">Aplacado 60-100cm</Option>
                <Option value="aplacado-100+">Aplacado +100cm</Option>
                <Option value="ninguno">Ninguno</Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="medidas"
          label="Medidas exactas"
          rules={[{ required: true, message: 'Indica las medidas' }]}
        >
          <TextArea
            rows={3}
            placeholder="Largo x ancho de cada tramo, medidas de isla si aplica, posición de fregadero y vitro..."
          />
        </Form.Item>

        <Form.Item name="archivo" label="Croquis o plano con medidas">
          <Upload beforeUpload={() => false} maxCount={1} accept="image/*,.pdf,.dwg">
            <Button icon={<UploadOutlined />}>Subir archivo</Button>
          </Upload>
        </Form.Item>

        <Form.Item name="notas" label="Notas adicionales">
          <TextArea rows={2} placeholder="Cualquier detalle extra que nos ayude..." />
        </Form.Item>

        <Divider>Tus datos de contacto</Divider>

        <Form.Item name="nombre" label="Nombre completo" rules={[{ required: true, message: 'Tu nombre' }]}>
          <Input placeholder="Nombre y apellidos" />
        </Form.Item>

        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email', message: 'Email válido' }]}>
              <Input placeholder="tu@email.com" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item name="telefono" label="Teléfono" rules={[{ required: true, message: 'Tu teléfono' }]}>
              <Input placeholder="+34 600 000 000" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item name="direccion" label="Dirección de instalación">
          <Input placeholder="Calle, número, ciudad..." />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block size="large" loading={loading}>
            Enviar solicitud de presupuesto
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}

const styles = {
  modeCard: {
    textAlign: 'center',
    padding: '24px 16px',
    height: '100%',
    border: '2px solid #E8E4DF',
  },
  modeIcon: {
    marginBottom: 20,
  },
  modeTitle: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 22,
    marginBottom: 12,
    color: '#2C2C2C',
  },
  modeDesc: {
    fontSize: 14,
    color: '#888',
    lineHeight: 1.6,
    marginBottom: 24,
  },
  formSection: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 18,
    color: '#8B7355',
    marginBottom: 16,
    marginTop: 8,
  },
};

export default Presupuesto;
