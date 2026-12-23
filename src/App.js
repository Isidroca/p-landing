import "./App.css";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Index from "./pages";
import PorqueProventa from "./pages/PorqueProventa";
import Install from "./pages/Install";
import Privacy from "./pages/privacy";
import PrivacyMeta from "./pages/privacyMeta";
import Android from "./pages/Android";
import TeclasRapidas from "./pages/TeclasRapidas";
import Planes from "./pages/Planes";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Register from "./pages/Register";
import FacturacionElectronica from "./pages/FacturacionElectronica";
import OrdenesCompra from "./pages/OrdenesCompra";
import Inventario from "./pages/Inventario";
import ProventaAuto from "./pages/ProventaAuto";
import FuerzaVenta from "./pages/FuerzaVenta";
import ProventaReparaciones from "./pages/ProventaReparaciones";
import ProventaKiosko from "./pages/ProventaKiosko";
import ProventaPos from "./pages/ProventaPos";
import Ema from "./pages/Ema";
import ScrollToTop from "./hooks/ScrollToTop";
function App() {


  return (
    <BrowserRouter basename={process.env.PUBLIC_URL}>
      <ScrollToTop />
      <Routes>
        <Route>
          <Route path="/" element={<Index />} />
          <Route path="/inicio" element={<Index />} />
          <Route path="/index" element={<Index />} />
          <Route path="/como-instalar-proventa" element={<Install />} />
          <Route path="/android" element={<Android />} />
          <Route path="/funcionalidades/teclas-rapidas" element={<TeclasRapidas />} />
          <Route path="/planes" element={<Planes />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/registro" element={<Register />} />
          <Route path="/privacidad" element={<Privacy />} />
          <Route path="/privacidad-meta" element={<PrivacyMeta />} />
          <Route path="/funcionalidades/facturacion-electronica" element={<FacturacionElectronica />} />
          <Route path="/funcionalidades/ordenes-de-compra" element={<OrdenesCompra />} />
          <Route path="/funcionalidades/inventario" element={<Inventario />} />
          <Route path="/proventa-auto" element={<ProventaAuto />} />
          <Route path="/fuerza-de-venta" element={<FuerzaVenta />} />
          <Route path="/proventa-reparaciones" element={<ProventaReparaciones />} />
          <Route path="/reparaciones" element={<ProventaReparaciones />} />
          <Route path="/proventa-kiosko" element={<ProventaKiosko />} />
          <Route path="/por-que-proventa" element={<PorqueProventa />} />
          <Route path="/kiosko" element={<ProventaKiosko />} />
          <Route path="/pos" element={<ProventaPos />} />
          <Route path="/funcionalidades/pos" element={<ProventaPos />} />
          <Route path="/ema" element={<Ema />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

