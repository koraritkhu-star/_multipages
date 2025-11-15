import React from "react";
import { Card, Row, Col, Container, Image, ListGroup } from "react-bootstrap";
import { FaGraduationCap, FaUniversity } from "react-icons/fa";
import HumanImg from "../img/Human.png";
import "bootstrap/dist/css/bootstrap.min.css";

const profile = {
  id: "67136194",
  name: "กรฤทธ์ คุมพวก",
  year: "2",
  major: "วิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์",
  faculty: "เทคโนโลยีสารสนเทศ",
  university: "ศรีปทุม",
};

const ProfileCard = () => {
  const cardStyle = {
    maxWidth: "900px",
    borderRadius: "30px",
    border: "1px solid blue",
    transition: "all 0.4s ease",
  };

  const imageStyle = {
    width: "200px",
    height: "200px",
    objectFit: "cover",
    borderRadius: "50%",
    border: "4px solid #fff",
    boxShadow: "0 0 15px rgba(13,110,253,0.25)",
  };

  const headerText = {
    fontSize: "1.6rem",
    fontWeight: "400", // ลดความหนาฟอนต์ลง
    background: "linear-gradient(90deg, #0d6efd, #6f42c1)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  };

  return (
    <Container className="my-5">
      <Card className="p-4 p-md-5 mx-auto text-dark" style={cardStyle}>
        <Card.Body>
          <Row className="align-items-center">
            {/* รูปภาพ */}
            <Col xs={12} md={5} className="text-center mb-4 mb-md-0">
              <Image
                src={HumanImg}
                alt="Profile"
                style={imageStyle}
                className="shadow-sm"
              />
            </Col>

            {/* ข้อมูล */}
            <Col xs={12} md={7}>
              <div className="text-md-start text-center">
                <p className="mb-1 text-secondary fw-light">
                  รหัสประจำตัว:{" "}
                  <span className="fw-normal text-dark">{profile.id}</span>
                </p>
                <h2 style={headerText} className="mb-2">
                  {profile.name}
                </h2>
                <p className="text-primary mb-4 fs-5 fw-light">
                  นักศึกษาชั้นปีที่ {profile.year}
                </p>

                <ListGroup
                  variant="flush"
                  className="text-start mx-auto mx-md-0 fs-5"
                  style={{ maxWidth: "500px" }}
                >
                  <ListGroup.Item className="px-0 py-2 border-0 bg-transparent">
                    <FaGraduationCap className="me-3 text-primary" />
                    <span className="text-muted">สาขา:</span>{" "}
                    <span className="text-dark">{profile.major}</span>
                  </ListGroup.Item>

                  <ListGroup.Item className="px-0 py-2 border-0 bg-transparent">
                    <FaUniversity className="me-3 text-primary" />
                    <span className="text-muted">คณะ:</span>{" "}
                    <span className="text-dark">{profile.faculty}</span>
                  </ListGroup.Item>

                  <ListGroup.Item className="px-0 py-2 border-0 bg-transparent">
                    <FaUniversity className="me-3 text-primary" />
                    <span className="text-muted">มหาวิทยาลัย:</span>{" "}
                    <span className="text-dark">{profile.university}</span>
                  </ListGroup.Item>
                </ListGroup>
              </div>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </Container>
  );
};

const Home = () => {
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center "
    >
      <ProfileCard />
    </div>
  );
};

export default Home;
