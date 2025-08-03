
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Index from "./pages/index";
import DoctorsList from "./pages/DoctorsList";
import DoctorProfile from "./pages/DoctorProfile";
import Specializations from "./pages/Specializations";
import NotFound from "./pages/Notfound";
// Add the correct import for TooltipProvider below.
// Example for shadcn/ui: 


const App = () => (

   
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/doctors" element={<DoctorsList />} />
          <Route path="/doctor/:id" element={<DoctorProfile />} />
          <Route path="/specializations" element={<Specializations />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>

);

export default App;