import { Button, Badge } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import 'bootstrap/dist/css/bootstrap.min.css';

const AppNavbar = ({ carts }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };


  const totalItems = carts.reduce((sum, item) => sum + (item.quantity || 1), 0);

  return (
    <div className="d-flex gap-3 justify-content-center mb-3">
      <Link to={'home'}>
        <Button variant="primary">Home</Button>
      </Link>
      <Link to={'calculator'}>
        <Button variant="outline-secondary">Calculator</Button>
      </Link>
      <Link to={'animation'}>
        <Button variant="outline-secondary">Animation</Button>
      </Link>
      <Link to={'components'}>
        <Button variant="outline-secondary">Components</Button>
      </Link>
      <Link to={'todos'}>
        <Button variant="outline-secondary">Todos</Button>
      </Link>
      <Link to={'/product'}>
        <Button variant="outline-info">Products</Button>
      </Link>
      <Link to={'/carts'}>
        <Button variant="outline-danger" className="position-relative">
          Carts
          {totalItems > 0 && (
            <Badge 
              bg="danger" 
              pill 
              className="position-absolute top-0 start-100 translate-middle"
              style={{
                fontSize: '0.7rem',
                minWidth: '20px',
                animation: 'pulse 0.5s ease-in-out'
              }}
            >
              {totalItems}
            </Badge>
          )}
        </Button>
      </Link>

      {/* ปุ่ม Logout */}
      <Button
        variant="danger"
        onClick={handleLogout}
        className="ms-2"
      >
        <i className="bi bi-box-arrow-right me-1"></i>
        Logout
      </Button>
      
      {/* CSS Animation */}
      <style>{`
        @keyframes pulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(1.2); }
        }
      `}</style>
    </div>
  );
};

export default AppNavbar;