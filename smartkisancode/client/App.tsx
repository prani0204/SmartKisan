import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Index from "./pages/Index";
import CropHealth from "./pages/CropHealth";
import Irrigation from "./pages/Irrigation";
import MarketPrices from "./pages/MarketPrices";
import Recommendations from "./pages/Recommendations";
import Sensors from "./pages/Sensors";
import IoTDevices from "./pages/IoTDevices";
import Notifications from "./pages/Notifications";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/crop-health" element={<CropHealth />} />
        <Route path="/irrigation" element={<Irrigation />} />
        <Route path="/market-prices" element={<MarketPrices />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/sensors" element={<Sensors />} />
        <Route path="/iot-devices" element={<IoTDevices />} />
        <Route path="/notifications" element={<Notifications />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
