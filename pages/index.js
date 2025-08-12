import React from "react";
import { Button, Space, Card, Typography } from "antd";
import { HeartOutlined, DownloadOutlined, LinkOutlined } from "@ant-design/icons";

const { Title, Paragraph } = Typography;

export default function ButtonPlayground() {
  const containerStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundImage: "url('https://media.tenor.com/t6izAvf5JBMAAAAi/pretty-derby-matikane.gif')",
    backgroundPosition: "center",
  };

  const cardStyle = {
    width: 420,
    borderRadius: 12,
    boxShadow: "0 8px 30px rgba(2,8,23,0.6)",
    overflow: "visible",
  };

  const headerStyle = {
    marginBottom: 8,
    textAlign: "center",
  };

  const hintStyle = {
    color: "rgba(0,0,0,0.45)",
    marginBottom: 12,
  };

  return (
    <div style={containerStyle}>
      <Card style={cardStyle} bodyStyle={{ padding: 20 }}>
        <div style={headerStyle}>
          <Title level={4} style={{ margin: 0 }}>
            Click Click
          </Title>
          <Paragraph style={hintStyle}>
            ClickClickClickClickClickClickClickClickClickClick
          </Paragraph>
        </div>

        <Space direction="vertical" size="middle" style={{ width: "100%" }}>
          <Button
            type="primary"
            block
            icon={<DownloadOutlined />}
            aria-label="Primary download"
          >
            Primary (block)
          </Button>

          <Button type="primary" danger block icon={<HeartOutlined />} aria-label="Danger primary">
            Primary (Danger)
          </Button>

          <div style={{ padding: 8, borderRadius: 8, background: "linear-gradient(90deg,#0b2546,#06283d)" }}>
            <Button type="default" ghost block aria-label="Ghost default">
              Ghost Default (on dark)
            </Button>
          </div>

          <Button type="dashed" disabled block aria-label="Disabled dashed">
            Dashed (Disabled)
          </Button>

          <Button type="text" danger block aria-label="Text danger">
            Text (Danger)
          </Button>
          <Button type="link" block icon={<LinkOutlined />} aria-label="Enabled link" href="https://www.youtube.com/watch?v=dQw4w9WgXcQ">
            Link (In the big 25?)
          </Button>
          <Button type="primary" ghost danger style={{ width: "100%" }} aria-label="Ghost danger primary">
            Primary + Ghost + Danger (experimental)
          </Button>
        </Space>
      </Card>
    </div>
  );
}
