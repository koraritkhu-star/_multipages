import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/css/bootstrap.min.css';

const AppFooter = () => {
  return (
    <>
    <div className="container">
        <div>
        <div className="d-flex align-items-center justify-content-center mb-2">
      <span className="badge bg-secondary rounded-pill px-3 py-2 fw-semibold">SPU</span>
      <span className="mx-2 text-secondary fw-bold">-</span>
      <span className="badge bg-secondary rounded-pill px-3 py-2 fw-semibold">SIT</span>
      <span className="mx-2 text-secondary fw-bold">-</span>
      <span className="badge bg-secondary rounded-pill px-3 py-2 fw-semibold">CSI</span>
    </div>

         </div>
         <div className="d-flex justify-content-center gap-3">
           <a href=""><i class="bi bi-facebook"></i></a>
           <hr style={{ border: '1px solid #334443', margin: '10px 0' }} />
           <a href=""><i class="bi bi-instagram"></i></a>
        </div>
    </div>
    </>
  );
};

export default AppFooter;
