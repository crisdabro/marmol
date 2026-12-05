import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Table, Tag, Select, Button, Card, Tabs, Space, Badge, Modal, Descriptions, Image } from 'antd';
import { LogoutOutlined, ReloadOutlined } from '@ant-design/icons';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, query, orderBy, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import dayjs from 'dayjs';

const STATUS_OPTIONS = [
  { value: 'nueva', label: 'Nueva', color: 'blue' },
  { value: 'contactada', label: 'Contactada', color: 'orange' },
  { value: 'presupuestada', label: 'Presupuestada', color: 'purple' },
  { value: 'cerrada', label: 'Cerrada', color: 'green' },
];

function Admin() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [presupuestos, setPresupuestos] = useState([]);
  const [contactos, setContactos] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (u) => {
      if (!u) {
        navigate('/admin/login');
      } else {
        setUser(u);
        setLoading(false);
      }
    });
    return unsubAuth;
  }, [navigate]);

  useEffect(() => {
    if (!user) return;

    const q1 = query(collection(db, 'presupuestos'), orderBy('createdAt', 'desc'));
    const unsub1 = onSnapshot(q1, (snap) => {
      setPresupuestos(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });

    const q2 = query(collection(db, 'contacto'), orderBy('createdAt', 'desc'));
    const unsub2 = onSnapshot(q2, (snap) => {
      setContactos(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });

    return () => { unsub1(); unsub2(); };
  }, [user]);

  const updateStatus = async (id, estado) => {
    await updateDoc(doc(db, 'presupuestos', id), { estado });
  };

  const presupuestoColumns = [
    {
      title: 'Fecha',
      dataIndex: 'createdAt',
      width: 120,
      render: (val) => val ? dayjs(val.toDate()).format('DD/MM/YYYY') : '-',
      sorter: (a, b) => (a.createdAt?.toMillis?.() || 0) - (b.createdAt?.toMillis?.() || 0),
    },
    {
      title: 'Nombre',
      dataIndex: 'nombre',
      width: 160,
    },
    {
      title: 'Tipo',
      dataIndex: 'tipo',
      width: 110,
      render: (val) => (
        <Tag color={val === 'experto' ? 'geekblue' : 'gold'}>
          {val === 'experto' ? 'Experto' : 'Explorador'}
        </Tag>
      ),
      filters: [
        { text: 'Experto', value: 'experto' },
        { text: 'Explorador', value: 'explorador' },
      ],
      onFilter: (value, record) => record.tipo === value,
    },
    {
      title: 'Email',
      dataIndex: 'email',
      width: 200,
    },
    {
      title: 'Teléfono',
      dataIndex: 'telefono',
      width: 140,
    },
    {
      title: 'Estado',
      dataIndex: 'estado',
      width: 150,
      render: (val, record) => (
        <Select
          value={val || 'nueva'}
          size="small"
          style={{ width: 130 }}
          onChange={(v) => updateStatus(record.id, v)}
          options={STATUS_OPTIONS}
        />
      ),
      filters: STATUS_OPTIONS.map((s) => ({ text: s.label, value: s.value })),
      onFilter: (value, record) => (record.estado || 'nueva') === value,
    },
    {
      title: '',
      width: 80,
      render: (_, record) => (
        <Button type="link" size="small" onClick={() => setSelectedItem(record)}>
          Ver
        </Button>
      ),
    },
  ];

  const contactoColumns = [
    {
      title: 'Fecha',
      dataIndex: 'createdAt',
      width: 120,
      render: (val) => val ? dayjs(val.toDate()).format('DD/MM/YYYY') : '-',
    },
    { title: 'Nombre', dataIndex: 'nombre', width: 160 },
    { title: 'Email', dataIndex: 'email', width: 200 },
    { title: 'Mensaje', dataIndex: 'mensaje' },
  ];

  if (loading) return null;

  const nuevas = presupuestos.filter((p) => !p.estado || p.estado === 'nueva').length;

  return (
    <div style={styles.wrapper}>
      <div style={styles.header}>
        <h1 style={styles.title}>Panel de Administración</h1>
        <Space>
          <span style={{ color: '#888', fontSize: 14 }}>{user?.email}</span>
          <Button
            icon={<LogoutOutlined />}
            onClick={() => signOut(auth)}
          >
            Salir
          </Button>
        </Space>
      </div>

      <Tabs
        defaultActiveKey="presupuestos"
        items={[
          {
            key: 'presupuestos',
            label: (
              <span>
                Solicitudes de Presupuesto{' '}
                {nuevas > 0 && <Badge count={nuevas} style={{ marginLeft: 8 }} />}
              </span>
            ),
            children: (
              <Card>
                <Table
                  dataSource={presupuestos}
                  columns={presupuestoColumns}
                  rowKey="id"
                  pagination={{ pageSize: 20 }}
                  scroll={{ x: 960 }}
                />
              </Card>
            ),
          },
          {
            key: 'contacto',
            label: 'Mensajes de Contacto',
            children: (
              <Card>
                <Table
                  dataSource={contactos}
                  columns={contactoColumns}
                  rowKey="id"
                  pagination={{ pageSize: 20 }}
                  scroll={{ x: 680 }}
                />
              </Card>
            ),
          },
        ]}
      />

      <Modal
        open={!!selectedItem}
        onCancel={() => setSelectedItem(null)}
        footer={null}
        width={700}
        title="Detalle de solicitud"
      >
        {selectedItem && (
          <Descriptions column={1} bordered size="small">
            <Descriptions.Item label="Tipo">
              <Tag color={selectedItem.tipo === 'experto' ? 'geekblue' : 'gold'}>
                {selectedItem.tipo === 'experto' ? 'Experto' : 'Explorador'}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Nombre">{selectedItem.nombre}</Descriptions.Item>
            <Descriptions.Item label="Email">{selectedItem.email}</Descriptions.Item>
            <Descriptions.Item label="Teléfono">{selectedItem.telefono}</Descriptions.Item>
            {selectedItem.direccion && (
              <Descriptions.Item label="Dirección">{selectedItem.direccion}</Descriptions.Item>
            )}

            {selectedItem.tipo === 'experto' && (
              <>
                <Descriptions.Item label="Forma encimera">{selectedItem.tipoEncimera}</Descriptions.Item>
                <Descriptions.Item label="Incluye isla">{selectedItem.incluyeIsla}</Descriptions.Item>
                <Descriptions.Item label="Material">{selectedItem.material}</Descriptions.Item>
                <Descriptions.Item label="Tipo canto">{selectedItem.tipoCanto}</Descriptions.Item>
                <Descriptions.Item label="Fregadero">{selectedItem.tipoFregadero}</Descriptions.Item>
                <Descriptions.Item label="Hueco vitro">{selectedItem.huecoVitro}</Descriptions.Item>
                <Descriptions.Item label="Copete">{selectedItem.copete || '-'}</Descriptions.Item>
                <Descriptions.Item label="Medidas">{selectedItem.medidas}</Descriptions.Item>
              </>
            )}

            {selectedItem.tipo === 'explorador' && (
              <>
                <Descriptions.Item label="Espacio">{selectedItem.espacio}</Descriptions.Item>
                <Descriptions.Item label="Medidas aprox">{selectedItem.medidasAprox}</Descriptions.Item>
                <Descriptions.Item label="Preferencia color">{selectedItem.preferenciaColor || '-'}</Descriptions.Item>
              </>
            )}

            {selectedItem.notas && (
              <Descriptions.Item label="Notas">{selectedItem.notas}</Descriptions.Item>
            )}

            {(selectedItem.archivoUrl || selectedItem.fotoUrl) && (
              <Descriptions.Item label="Archivo adjunto">
                <a href={selectedItem.archivoUrl || selectedItem.fotoUrl} target="_blank" rel="noopener noreferrer">
                  Ver archivo
                </a>
              </Descriptions.Item>
            )}

            <Descriptions.Item label="Estado">
              <Select
                value={selectedItem.estado || 'nueva'}
                style={{ width: 150 }}
                onChange={(v) => {
                  updateStatus(selectedItem.id, v);
                  setSelectedItem({ ...selectedItem, estado: v });
                }}
                options={STATUS_OPTIONS}
              />
            </Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </div>
  );
}

const styles = {
  wrapper: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '24px',
    minHeight: '100vh',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    flexWrap: 'wrap',
    gap: 16,
  },
  title: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 28,
    margin: 0,
  },
};

export default Admin;
