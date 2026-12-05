import React from 'react';
import { Card } from 'antd';
import { motion } from 'framer-motion';

function MaterialCard({ material, onClick }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card
        hoverable
        onClick={onClick}
        cover={
          <div style={styles.imageWrap}>
            <img
              src={material.image}
              alt={material.name}
              style={styles.image}
              loading="lazy"
            />
          </div>
        }
        styles={{ body: { padding: 16 } }}
      >
        <h3 style={styles.name}>{material.name}</h3>
        <p style={styles.desc}>{material.description}</p>
      </Card>
    </motion.div>
  );
}

const styles = {
  imageWrap: {
    height: 200,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.3s',
  },
  name: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 18,
    marginBottom: 4,
    color: '#2C2C2C',
  },
  desc: {
    fontSize: 13,
    color: '#888',
    lineHeight: 1.5,
    margin: 0,
  },
};

export default MaterialCard;
