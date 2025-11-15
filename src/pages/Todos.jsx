import { useState, useEffect } from "react";
import { Table, Button, Form, Modal, Container, Card } from "react-bootstrap";
import { fetchTodos } from "../data/todos";

function Todo() {
  const [todos, setTodos] = useState([]);
  const [showOnlyWaiting, setShowOnlyWaiting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const data = fetchTodos().map((t) => ({
      id: t.id,
      title: t.title,
      status: t.completed ? "done" : "waiting",
    }));
    setTodos(data);
  }, []);

  const filteredTodos = showOnlyWaiting
    ? todos.filter((t) => t.status === "waiting")
    : todos;

  const totalPages = Math.ceil(filteredTodos.length / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const currentTodos = filteredTodos.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const toggleStatus = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              status: todo.status === "waiting" ? "done" : "waiting",
            }
          : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const addTodo = () => {
    if (newTitle.trim() === "") return;
    const newTodo = {
      id: todos.length + 1,
      title: newTitle,
      status: "waiting",
    };
    setTodos([...todos, newTodo]);
    setShowModal(false);
    setNewTitle("");
  };

  // Custom Styles
  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem'
  };

  const cardStyle = {
    borderRadius: '20px',
    border: 'none',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    overflow: 'hidden'
  };

  const headerStyle = {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '2rem',
    marginBottom: '0'
  };

  const controlsStyle = {
    padding: '1.5rem',
    backgroundColor: '#f8f9fa',
    borderBottom: '1px solid #dee2e6'
  };

  const tableStyle = {
    marginBottom: '0',
    fontSize: '0.95rem'
  };

  const badgeStyle = {
    padding: '0.4rem 0.8rem',
    borderRadius: '8px',
    fontWeight: '500',
    fontSize: '0.85rem'
  };

  const buttonStyle = {
    borderRadius: '8px',
    padding: '0.4rem 1rem',
    fontWeight: '500',
    transition: 'all 0.3s ease'
  };

  const paginationStyle = {
    padding: '1.5rem',
    backgroundColor: '#f8f9fa',
    borderTop: '1px solid #dee2e6'
  };

  return (
    <div style={containerStyle}>
      <Card style={cardStyle}>
        {/* Header */}


        {/* Controls */}
        <div style={controlsStyle}>
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
            <Form.Check
              type="switch"
              id="waiting-switch"
              label={
                <span style={{ fontSize: '0.95rem' }}>
                  Show only{" "}
                  <span 
                    className="badge bg-warning text-dark"
                    style={badgeStyle}
                  >
                    ⏰ Waiting
                  </span>
                </span>
              }
              checked={showOnlyWaiting}
              onChange={() => setShowOnlyWaiting(!showOnlyWaiting)}
              style={{ fontSize: '1rem' }}
            />

            <div className="d-flex align-items-center gap-2">
              <span style={{ fontSize: '0.9rem', color: '#6c757d' }}>Items per page:</span>
              <Form.Select
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setPage(1);
                }}
                style={{
                  width: '140px',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                  padding: '0.5rem'
                }}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </Form.Select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="table-responsive">
          <Table hover style={tableStyle}>
            <thead style={{ backgroundColor: '#f8f9fa' }}>
              <tr>
                <th style={{ width: '80px', textAlign: 'center', fontSize: '0.9rem' }}>ID</th>
                <th style={{ fontSize: '0.9rem' }}>Title</th>
                <th style={{ width: '250px', textAlign: 'right', fontSize: '0.9rem' }}>
                  <div className="d-flex justify-content-between align-items-center">
                    <span>Actions</span>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => setShowModal(true)}
                      style={{
                        ...buttonStyle,
                        padding: '0.3rem 0.8rem'
                      }}
                    >
                      ➕ Add New
                    </Button>
                  </div>
                </th>
              </tr>
            </thead>

            <tbody>
              {currentTodos.map((todo) => (
                <tr key={todo.id} style={{ transition: 'all 0.2s ease' }}>
                  <td className="text-center align-middle">
                    <span 
                      className="badge bg-secondary"
                      style={badgeStyle}
                    >
                      {todo.id}
                    </span>
                  </td>

                  <td className="align-middle" style={{ fontSize: '0.95rem' }}>
                    {todo.title}
                  </td>

                  <td className="text-end align-middle">
                    <div className="d-flex gap-2 justify-content-end">
                      {todo.status === "waiting" ? (
                        <Button
                          variant="warning"
                          size="sm"
                          onClick={() => toggleStatus(todo.id)}
                          style={buttonStyle}
                        >
                          ⏰ Waiting
                        </Button>
                      ) : (
                        <Button
                          variant="success"
                          size="sm"
                          onClick={() => toggleStatus(todo.id)}
                          style={buttonStyle}
                        >
                          ✅ Done
                        </Button>
                      )}
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => deleteTodo(todo.id)}
                        style={buttonStyle}
                      >
                        🗑️
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>

        {/* Pagination */}
        <div style={paginationStyle}>
          <div className="d-flex justify-content-center align-items-center gap-2 flex-wrap">
            <Button
              variant="outline-primary"
              size="sm"
              onClick={() => setPage(1)}
              disabled={page === 1}
              style={{ ...buttonStyle, minWidth: '70px' }}
            >
              First
            </Button>
            <Button
              variant="outline-primary"
              size="sm"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              style={buttonStyle}
            >
              ‹
            </Button>

            <span 
              className="px-3 py-1"
              style={{
                backgroundColor: 'white',
                borderRadius: '8px',
                border: '1px solid #dee2e6',
                fontSize: '0.9rem',
                fontWeight: '500',
                minWidth: '80px',
                textAlign: 'center'
              }}
            >
              {page} / {totalPages}
            </span>

            <Button
              variant="outline-primary"
              size="sm"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              style={buttonStyle}
            >
              ›
            </Button>
            <Button
              variant="outline-primary"
              size="sm"
              onClick={() => setPage(totalPages)}
              disabled={page === totalPages}
              style={{ ...buttonStyle, minWidth: '70px' }}
            >
              Last
            </Button>
          </div>
        </div>
      </Card>

      {/* Modal */}
      <Modal 
        show={showModal} 
        onHide={() => setShowModal(false)}
        centered
      >
        <Modal.Header 
          closeButton
          style={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none'
          }}
        >
          <Modal.Title className="text-white">➕ Add New Todo</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ padding: '2rem' }}>
          <Form.Group>
            <Form.Label style={{ fontWeight: '500', fontSize: '0.95rem' }}>
              Todo Title
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your todo here..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              style={{
                borderRadius: '8px',
                padding: '0.75rem',
                fontSize: '0.95rem'
              }}
              autoFocus
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer style={{ borderTop: '1px solid #dee2e6' }}>
          <Button 
            variant="secondary" 
            onClick={() => setShowModal(false)}
            style={buttonStyle}
          >
            Cancel
          </Button>
          <Button 
            variant="primary" 
            onClick={addTodo}
            style={buttonStyle}
          >
            💾 Save Todo
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default Todo;