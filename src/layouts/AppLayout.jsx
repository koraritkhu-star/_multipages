import { Outlet } from "react-router-dom";

import AppHeader from "../components/AppHeader";
import AppNavbar from "../components/AppNavber";
import AppFooter from "../components/AppFooter";

const AppLayout = ({ product, carts, setCarts }) => {
  return (
    <>
      <AppHeader />
      <AppNavbar carts={carts} product={product} setCarts={setCarts} />
      <Outlet />
      <AppFooter />
    </>
  );
};

export default AppLayout;
