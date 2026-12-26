import { BrowserRouter, Route, Routes } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import Login from './components/Login/Login';
import NoPage from './components/NoPage/NoPage';
import Signup from './components/Signup/Signup';
import RequireAuth from './components/common/RequireAuth';
import ForgotPassword from './components/forgotpassword/ForgotPassword';
import Layout from './components/layout/Layout';
import VerifyOtp from './components/verifyotp/VerifyOtp';
import Attendance from './pages/Attendance';
import Class from './pages/Class';
import Home from './pages/Home';
import MyAttendance from './pages/MyAttendance';
import Profile from './pages/Profile';
import TotalStudent from './pages/TotalStudent';
import TotalTeacher from './pages/TotalTeacher';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path='class' element={<Class />} />
          <Route element={<RequireAuth />}>
            <Route path='profile' element={<Profile />} />
          </Route>
          <Route element={<RequireAuth roles={["admin", "teacher"]} />}>
            <Route path='total-students' element={<TotalStudent />} />
            <Route path='attendance' element={<Attendance />} />
          </Route>
          <Route element={<RequireAuth roles={["student"]} />}>
            <Route path='my-attendance' element={<MyAttendance />} />
          </Route>
          <Route element={<RequireAuth roles={["admin"]} />}>
            <Route path='total-teachers' element={<TotalTeacher />} />
          </Route>
          <Route path='login' element={<Login />} />
          <Route path='forgot-password' element={<ForgotPassword />} />
          <Route path='signup' element={<Signup />} />
          <Route path='verify' element={<VerifyOtp />} />
          <Route path="*" element={<NoPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
