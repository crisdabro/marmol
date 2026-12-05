import React, { useState } from 'react';
import { Row, Col, Radio, Modal, Button } from 'antd';
import { Link } from 'react-router-dom';
import MaterialCard from '../components/MaterialCard';
import { MATERIALS } from '../constants';

function Materiales() {
  const [filter, setFilter] = useState('todos');
  const [selected, setSelected] = useState(null);

  const filtered = filter === 'todos'
    ? MATERIALS
    : MATERIALS.filter((m) => m.type === filter);

  return (
    <div className="section">
      <h1 className="section-title">Nuestros Materiales</h1>
      <p className="section-subtitle">
        Explora nuestra selección de mármoles y piedras naturales
      </p>

      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <Radio.Group
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          size="large"
          buttonStyle="solid"
        >
          <Radio.Button value="todos">Todos</Radio.Button>
          <Radio.Button value="marmol">Mármol</Radio.Button>
          <Radio.Button value="granito">Granito</Radio.Button>
          <Radio.Button value="cuarzo">Cuarzo</Radio.Button>
        </Radio.Group>
      </div>

      <Row gutter={[24, 24]}>
        {filtered.map((mat) => (
          <Col xs={24} sm={12} md={8} key={mat.id}>
            <MaterialCard material={mat} onClick={() => setSelected(mat)} />
          </Col>
        ))}
      </Row>

      <Modal
        open={!!selected}
        onCancel={() => setSelected(null)}
        footer={null}
        width={700}
        centered
      >
        {selected && (
          <div>
            <img
              src={selected.installed}
              alt={`${selected.name} instalado`}
              style={styles.modalImage}
            />
            <h2 style={styles.modalTitle}>{selected.name}</h2>
            <p style={styles.modalDesc}>{selected.description}</p>
            <div style={{ marginTop: 24 }}>
              <Link to="/presupuesto">
                <Button type="primary" size="large">
                  Solicitar presupuesto con este material
                </Button>
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

const styles = {
  modalImage: {
    width: '100%',
    height: 350,
    objectFit: 'cover',
    borderRadius: 8,
    marginBottom: 20,
  },
  modalTitle: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 28,
    marginBottom: 8,
  },
  modalDesc: {
    fontSize: 16,
    color: '#666',
    lineHeight: 1.6,
  },
};

export default Materiales;
