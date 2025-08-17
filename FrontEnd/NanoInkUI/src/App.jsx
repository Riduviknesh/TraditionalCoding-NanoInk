// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Shared/Header";
import Footer from "./components/Shared/Footer";

import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";

import ModeSelector from "./components/Dashboard/ModeSelector";
import InkModeOptions from './components/Dashboard/InkPrediction/InkModeOptions';
import InkRecommenderForm from "./components/Dashboard/InkPrediction/InkRecommenderForm";
import InkRecommenderResult from './components/Dashboard/InkPrediction/InkRecommenderResult.jsx';
import InkClosedLoop from "./components/Dashboard/InkPrediction/ClosedLoopForm.jsx";
import InkClosedLoopResult from "./components/Dashboard/InkPrediction/ClosedLoopResult.jsx"


import ProtectedRoute from "./components/Shared/ProtectedRoute"; // ✅

const LayoutWrapper = ({ children }) => {
  const location = useLocation();
  const hideHeaderFooter = ["/login", "/register"].includes(location.pathname);

  return (
    <>
      {!hideHeaderFooter && <Header />}
      <main className={hideHeaderFooter ? "" : "px-3"} style={{ minHeight: "100vh" }}>
        {children}
      </main>
      {!hideHeaderFooter && <Footer />}
    </>
  );
};


const App = () => {
  return (
    <BrowserRouter>
      <LayoutWrapper>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route path="/" element={
            <ProtectedRoute><ModeSelector /></ProtectedRoute>
          } />
          <Route path="/ink/options" element={
            <ProtectedRoute><InkModeOptions /></ProtectedRoute>
          } />
          <Route path="/ink/recommender" element={
            <ProtectedRoute><InkRecommenderForm /></ProtectedRoute>
          } />
          <Route path="/ink/recommender/results" element={
            <ProtectedRoute><InkRecommenderResult /></ProtectedRoute>
          } />
          <Route path="/ink/closed-loop" element={
            <ProtectedRoute><InkClosedLoop /></ProtectedRoute>
          } />
          <Route path="/ink/closed-loop/result" element={
            <ProtectedRoute><InkClosedLoopResult /></ProtectedRoute>
          } />
        </Routes>
      </LayoutWrapper>
    </BrowserRouter>
  );
};

export default App;
