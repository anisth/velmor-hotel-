import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Common Components
import Navbar from './component/common/Navbar';
import Footer from './component/common/Footer';

// Pages
import HomePage from './component/home/HomePage';
import LoginPage from './component/auth/LoginPage';
import RegisterPage from './component/auth/RegisterPage';
import AllRoomsPage from './component/booking_rooms/AllRoomsPage';
import FindBookingPage from './component/booking_rooms/FindBookingPage';
import RoomDetailsPage from './component/booking_rooms/RoomDetailsPage';
import ProfilePage from './component/profile/ProfilePage';
import EditProfilePage from './component/profile/EditProfilePage';
import AdminPage from './component/admin/AdminPage';
import ManageRoomPage from './component/admin/ManageRoomPage';
import ManageBookingsPage from './component/admin/ManageBookingsPage';
import AddRoomPage from './component/admin/AddRoomPage';
import EditRoomPage from './component/admin/EditRoomPage';
import EditBookingPage from './component/admin/EditBookingPage';




const App = () => {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-grow bg-gray-50">
          <Routes>
            {/* Public Routes */}
            <Route path="/home" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path='rooms' element={<AllRoomsPage/>}/>
            <Route path='/find-booking' element={<FindBookingPage/>}/>

            {/* Protected Routes */}
            <Route path='/room-details-book/:roomId'
             element={<RoomDetailsPage />}/>
             <Route path='profile'
             element={<ProfilePage/>}/>
             <Route path='/edit-profile'
             element={<EditProfilePage/>}/>

             {/* Admin Routes */}
             <Route path='admin' 
             element={<AdminPage/>}/>

             <Route path='/admin/manage-rooms'
             element={<ManageRoomPage/>}/>

             <Route path='/admin/edit-room/:roomId'
             element={<EditRoomPage/>}/>

             <Route path='/admin/add-room'
             element={<AddRoomPage/>}/>

             <Route path='/admin/manage-bookings'
             element={<ManageBookingsPage/>}/>

             <Route path='/admin/edit-booking/:bookingCode'
             element={<EditBookingPage/>}/>

            <Route path="*" element={<Navigate to="/home" />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
