import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaBook, FaChalkboardTeacher, FaLaptopCode, FaUserGraduate, FaFlask, FaGlobe, FaLanguage, FaBrain, FaSchool, FaUserTie, FaMicroscope, FaLaptop, FaUsers, FaUniversity, FaRegLightbulb } from 'react-icons/fa';
import '../ServicePage.css';

const categories = [
  {
    title: '🏫 Academic & School Support',
    icon: <FaSchool />,
    services: [
      'Home Tutors (Class 1 to 12)',
      'Online Tutors',
      'Private Tuition Classes',
      'Competitive Exam Coaching (UPSC, SSC, Banking)',
      'Entrance Exam Coaching (NEET, JEE, CLAT, CUET)',
      'Spoken English Classes',
      'Hindi/Regional Language Tutors',
      'Remedial Classes for Slow Learners',
    ],
  },
  {
    title: '💻 IT & Computer Training',
    icon: <FaLaptopCode />,
    services: [
      'Web Development Training',
      'Digital Marketing Courses',
      'Graphic Design / UI-UX Design',
      'Tally & Accounting Software Training',
      'MS Office / Excel Classes',
      'Cyber Security Training',
      'Programming Languages (Python, Java, C++)',
      'Data Science & AI Courses',
    ],
  },
  {
    title: '💼 Professional & Career Courses',
    icon: <FaUserTie />,
    services: [
      'Soft Skills / Personality Development',
      'Interview Preparation Coaching',
      'IELTS / TOEFL Coaching',
      'Foreign Language Courses (French, German, Japanese)',
      'MBA Entrance Coaching (CAT, GMAT)',
      'Career Counseling',
      'Business Communication Training',
      'Work from Home Skills Training',
    ],
  },
  {
    title: '🧪 Science & Engineering Coaching',
    icon: <FaFlask />,
    services: [
      'IIT-JEE Coaching',
      'NEET / Medical Coaching',
      'Physics, Chemistry, Maths Subject Experts',
      'Engineering Entrance Preparation',
      'Diploma Exam Coaching',
    ],
  },
  {
    title: '🖥️ Online Learning Platforms',
    icon: <FaLaptop />,
    services: [
      'E-Learning Centers',
      'Hybrid Class Providers (Offline + Online)',
      'YouTube Coaching Channels',
      'Live Zoom Tutoring',
      'LMS / Coaching App Providers',
    ],
  },
  {
    title: '📚 Specialized Coaching',
    icon: <FaRegLightbulb />,
    services: [
      'NATA / NID / NIFT Entrance Coaching (Design)',
      'Law Entrance (CLAT / AILET)',
      'Hotel Management Entrance Coaching',
      'Army / Defence Coaching (NDA, CDS)',
      'Government Job Coaching (Railway, Police, State PSC)',
      'Civil Services Coaching',
    ],
  },
];

const Education = () => (
  <div className="service-page education-page">
    <Container>
      <div className="mb-5 text-center">
        <h1 className="display-5 fw-bold">Education & Training Services</h1>
        <p className="lead">Find the best coaching, training, and learning support for every need.</p>
      </div>
      <Row>
        {categories.map((cat, idx) => (
          <Col md={6} lg={4} className="mb-4" key={cat.title}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <div className="d-flex align-items-center mb-3">
                  <span style={{ fontSize: 28, marginRight: 12 }}>{cat.icon}</span>
                  <Card.Title as="h5" className="mb-0">{cat.title}</Card.Title>
                </div>
                <ul className="ps-3 mb-0">
                  {cat.services.map(service => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  </div>
);

export default Education;
