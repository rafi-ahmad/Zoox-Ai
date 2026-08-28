import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";

import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import AiWriter from "./pages/AiWriter.jsx";
import AiImageGenerator from "./pages/AiImageGenerator.jsx";
import AiChatAssistant from "./pages/AiChatAssistant.jsx";
import CodeGenerator from "./pages/CodeGenerator.jsx";
import VoiceToText from "./pages/VoiceToText.jsx";
import AiAnalyzer from "./pages/AiAnalyzer.jsx";
import Projects from "./pages/Projects.jsx";
import Analytics from "./pages/Analytics.jsx";
import Workflows from "./pages/Workflows.jsx";
import Integrations from "./pages/Integrations.jsx";
import Billing from "./pages/Billing.jsx";
import Settings from "./pages/Settings.jsx";

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/ai-writer" element={<ProtectedRoute><AiWriter /></ProtectedRoute>} />
      <Route path="/ai-image-generator" element={<ProtectedRoute><AiImageGenerator /></ProtectedRoute>} />
      <Route path="/ai-chat-assistant" element={<ProtectedRoute><AiChatAssistant /></ProtectedRoute>} />
      <Route path="/code-generator" element={<ProtectedRoute><CodeGenerator /></ProtectedRoute>} />
      <Route path="/voice-to-text" element={<ProtectedRoute><VoiceToText /></ProtectedRoute>} />
      <Route path="/ai-analyzer" element={<ProtectedRoute><AiAnalyzer /></ProtectedRoute>} />
      <Route path="/projects" element={<ProtectedRoute><Projects /></ProtectedRoute>} />
      <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
      <Route path="/workflows" element={<ProtectedRoute><Workflows /></ProtectedRoute>} />
      <Route path="/integrations" element={<ProtectedRoute><Integrations /></ProtectedRoute>} />
      <Route path="/billing" element={<ProtectedRoute><Billing /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
