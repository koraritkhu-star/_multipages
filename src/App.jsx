import { useState, useEffect } from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Components from "./pages/Components";
import Home from "./pages/Home.jsx";
import Animation from "./pages/Animation.jsx";
import Calculator from "./pages/Calculator.jsx";
import ForwardToHome from "./pages/ForwardToHome.jsx";
import AppLayout from "./layouts/AppLayout.jsx";
import Todos from "./pages/Todos.jsx"
import Product from './pages/Product.jsx'
import { fetchproduct } from './data/product.jsx';
import Carts from './pages/Carts.jsx'

function App() {
  const [product, setProduct] = useState([])
  const [carts, setCarts] = useState([])
  
  useEffect(() => {
    const loadProducts = async () => {
      const data = await fetchproduct()
      setProduct(data.slice(0, 8))
    }
    loadProducts()
  }, [])
  
  return (
    <AuthProvider>
      <BrowserRouter basename="/_multipages">
        <Routes>
          {/* หน้า Login - ไม่ต้อง login */}
          <Route path="/login" element={<Login />} />

          {/* หน้าอื่นๆ - ต้อง login ก่อน */}
          <Route element={
            <ProtectedRoute>
              <AppLayout product={product} carts={carts} setCarts={setCarts} />
            </ProtectedRoute>
          }>
            <Route path="home" element={<Home />} />
            <Route path='/product' element={<Product
              product={product}
              carts={carts}
              setCarts={setCarts}
            />} />
            <Route path='/carts' element={<Carts
              product={product}
              carts={carts}
              setCarts={setCarts}
            />} />
            <Route path="components" element={<Components />} />
            <Route path="animation" element={<Animation />} />
            <Route path="calculator" element={<Calculator />} />
            <Route path="todos" element={<Todos />} />
            <Route path="*" element={<ForwardToHome />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;