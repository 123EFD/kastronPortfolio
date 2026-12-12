import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LazyMotion, domMax, MotionConfig } from "motion/react";
import { Home } from "./Pages/Home";
import { NotFound } from "./Pages/NotFound";
import { Toaster } from "@/components/UI/toaster";
import { Navbar } from "./components/Navbar";

function App() {
  return (
    <LazyMotion features={domMax}>
      <MotionConfig
        reducedMotion="user"
        transition={{ type: "spring", stiffness: 380, damping: 28 }}
      >
        <Toaster />
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route index element={<Home />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
