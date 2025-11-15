import React from "react";
import { Container, Navbar } from "react-bootstrap";

const AppHeader = () => {
  return (
    <Navbar
      className="shadow-lg mb-4 position-relative overflow-hidden"
      style={{ 
        backgroundColor: '#2c3e50',
        borderBottom: '3px solid #95a5a6'
      }}
    >
      {/* Animated lines background */}
      <div 
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              90deg,
              transparent,
              transparent 50px,
              rgba(149, 165, 166, 0.05) 50px,
              rgba(149, 165, 166, 0.05) 51px
            )
          `,
          animation: 'slideRight 20s linear infinite'
        }}
      />
      
      {/* Corner decorations */}
      <div 
        className="position-absolute"
        style={{
          top: 0,
          left: 0,
          width: '100px',
          height: '100px',
          background: 'linear-gradient(135deg, rgba(149, 165, 166, 0.2) 0%, transparent 50%)',
        }}
      />
      <div 
        className="position-absolute"
        style={{
          bottom: 0,
          right: 0,
          width: '100px',
          height: '100px',
          background: 'linear-gradient(315deg, rgba(149, 165, 166, 0.2) 0%, transparent 50%)',
        }}
      />
      
      <Container className="d-flex flex-column text-center position-relative py-3">
        <div 
          className="mb-2"
          style={{
            display: 'inline-block',
            margin: '0 auto'
          }}
        >
          <h1 
            className="fw-bold mb-0" 
            style={{ 
              color: '#ecf0f1',
              fontSize: '2.5rem',
              letterSpacing: '0.8rem',
              borderBottom: '2px solid #7f8c8d',
              paddingBottom: '0.5rem',
              animation: 'glowText 2s ease-in-out infinite alternate'
            }}
          >
            CSI205
          </h1>
        </div>
        
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem'
          }}
        >
          <div style={{ 
            width: '50px', 
            height: '1px', 
            backgroundColor: '#95a5a6',
            animation: 'expandWidth 1.5s ease-out'
          }} />
          
          <h4 
            className="mb-0"
            style={{ 
              color: '#bdc3c7',
              fontSize: '1rem',
              letterSpacing: '0.2rem',
              fontWeight: '300',
              animation: 'fadeIn 1s ease-out 0.5s backwards'
            }}
          >
            FRONT END SOFTWARE DEVELOPMENT
          </h4>
          
          <div style={{ 
            width: '50px', 
            height: '1px', 
            backgroundColor: '#95a5a6',
            animation: 'expandWidth 1.5s ease-out'
          }} />
        </div>
      </Container>

      <style>{`
        @keyframes slideRight {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(50px);
          }
        }
        
        @keyframes glowText {
          from {
            text-shadow: 0 0 5px rgba(236, 240, 241, 0.3);
          }
          to {
            text-shadow: 0 0 15px rgba(236, 240, 241, 0.5), 0 0 25px rgba(149, 165, 166, 0.3);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes expandWidth {
          from {
            width: 0;
          }
          to {
            width: 50px;
          }
        }
      `}</style>
    </Navbar>
  );
};

export default AppHeader;