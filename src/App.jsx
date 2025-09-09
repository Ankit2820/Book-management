import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import { SWRConfig } from "swr";

function App() {
  return (
    <SWRConfig value={{ revalidateOnFocus: false }}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
    
        </Routes>
      </BrowserRouter>
    </SWRConfig>
  );
}

export default App;

