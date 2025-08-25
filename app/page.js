import React from 'react';
import { Row, Col } from 'antd';
export default function Page() {
  return (
    <div className="page-container">
      <h1 className="title">Tata Letak Grid Ant Design</h1>
      <p className="subtitle">
        Ini adalah contoh tata letak 3-kolom dasar menggunakan komponen <code>Row</code> dan <code>Col</code> Ant Design.
        Nilai span berjumlah 24 (6 + 12 + 6).
      </p>

      <Row gutter={[16, 16]} justify="center">
        <Col span={6}>
          <div className="column-style">
            <span className="text-xl font-semibold">Menu</span>
          </div>
        </Col>

        <Col span={12}>
          <div className="column-style">
            <span className="text-xl font-semibold">Content</span>
          </div>
        </Col>

        <Col span={6}>
          <div className="column-style">
            <span className="text-xl font-semibold">Sidebar</span>
          </div>
        </Col>
      </Row>
    </div>
  );
}
