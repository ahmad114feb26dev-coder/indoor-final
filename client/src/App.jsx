import React from "react";
import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Public Pages
import Home from "./pages/Home";
import Booking from "./pages/Booking";
import Cricket from "./pages/Cricket";
import Badminton from "./pages/Badminton";
import BowlingNet from "./pages/BowlingNet";
import PracticeVenue from "./pages/PracticeVenue";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VerifyOtp from "./pages/VerifyOtp";
import Account from "./pages/Account";

// Admin Panel
import AdminLayout from "./admin/AdminLayout";
import AdminDashboard from "./admin/AdminDashboard";
import AdminBookings from "./admin/AdminBookings";
import AdminSlots from "./admin/AdminSlots";
import AdminSports from "./admin/AdminSports";
import AdminPackages from "./admin/AdminPackages";
import AdminUsers from "./admin/AdminUsers";
import AdminBlogs from "./admin/AdminBlogs";
import AdminGallery from "./admin/AdminGallery";
import AdminMessages from "./admin/AdminMessages";
import AdminAccount from "./admin/AdminAccount";
import AdminHero from "./admin/AdminHero";
import AdminFeatures from "./admin/AdminFeatures";
import AdminPremiumCards from "./admin/AdminPremiumCards";

// Toast Notifications
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const PublicLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-arenaBlack text-white transition-colors duration-300">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public Website Routes */}
            <Route path="/" element={<PublicLayout />}>
              <Route index element={<Home />} />
              <Route path="booking" element={<Booking />} />
              <Route path="cricket" element={<Cricket />} />
              <Route path="badminton" element={<Badminton />} />
              <Route path="bowling-net" element={<BowlingNet />} />
              <Route path="practice-venue" element={<PracticeVenue />} />
              <Route path="gallery" element={<Gallery />} />
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
              <Route path="blog" element={<Blog />} />
              <Route path="blog/:id" element={<BlogDetail />} />
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
              <Route path="verify-otp" element={<VerifyOtp />} />
              <Route path="account" element={<Account />} />
            </Route>

            {/* Admin Dashboard Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="hero" element={<AdminHero />} />
              <Route path="bookings" element={<AdminBookings />} />
              <Route path="slots" element={<AdminSlots />} />
              <Route path="sports" element={<AdminSports />} />
              <Route path="packages" element={<AdminPackages />} />
              <Route path="features" element={<AdminFeatures />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="blogs" element={<AdminBlogs />} />
              <Route path="gallery" element={<AdminGallery />} />
              <Route path="messages" element={<AdminMessages />} />
              <Route path="account" element={<AdminAccount />} />
              <Route path="premium-cards" element={<AdminPremiumCards />} />
            </Route>
          </Routes>

          <ToastContainer
            position="bottom-right"
            autoClose={3000}
            theme="dark"
            toastClassName="bg-arenaDarkGrey border border-neonGreen text-white text-xs font-sans rounded-xl shadow-glow"
          />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
