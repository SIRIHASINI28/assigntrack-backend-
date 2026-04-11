import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Auth from './pages/Auth.jsx';

import StudentDashboard from './pages/student/Dashboard.jsx';
import TeacherDashboard from './pages/teacher/Dashboard.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Auth />} />

        <Route path="/student/dashboard" element={
          <Layout>
            <StudentDashboard />
          </Layout>
        } />

        <Route path="/teacher/dashboard" element={
          <Layout>
            <TeacherDashboard />
          </Layout>
        } />

      </Routes>
    </BrowserRouter>
  );
}

export default App;