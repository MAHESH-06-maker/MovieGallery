import React from "react";
import Gallery from "./Pages/CardGallery/Gallery";
import Home from "./Pages/CardGallery/Home";
import { Route, Routes } from "react-router-dom";
import Favorites from "./Pages/CardGallery/Favorites";
import Layout from "./Layout";
import BlogHome from "./Pages/Blog/BlogHome";
import AllPost from "./Pages/Blog/AllPost";
import Login from "./Pages/Blog/Login";
import SignUp from "./Pages/Blog/SignUp";
import AddPost from "./Pages/Blog/AddPost";
import EditPost from "./Pages/Blog/EditPost";
import Post from "./Pages/Blog/Post";
import BlogLayout from "./BlogLayout";
import AuthLayout from "./components/AuthLayout";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import authService from "./appwrite/auth";
import { login, logout } from "./store/authSlice";

const App = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authService.getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login({ userData }));
        } else {
          dispatch(logout());
        }
      })
      .finally(() => setLoading(false));
  }, [dispatch]);

  if (loading) {
    return (
      <div style={{ backgroundColor: 'var(--color-cream)', fontFamily: 'var(--font-main)' }} className="flex justify-center items-center h-screen flex-col gap-4">
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <div style={{ width: 14, height: 14, backgroundColor: 'var(--color-terracotta)', borderRadius: '50%' }} className="mm-pulse" />
          <div style={{ width: 10, height: 10, backgroundColor: 'var(--color-mustard)', borderRadius: '50%' }} className="mm-pulse" />
          <div style={{ width: 14, height: 14, backgroundColor: 'var(--color-sage)', borderRadius: '50%' }} className="mm-pulse" />
        </div>
        <p style={{ color: 'var(--color-charcoal)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', fontSize: '0.85rem' }}>
          Loading…
        </p>
      </div>
    );
  }
  return (
    <Routes>
      <Route path='/' element={<Home />}></Route>
      <Route element={<Layout />}>
        <Route path='/gallery' element={<Gallery />}></Route>
        <Route path='/favorites' element={<Favorites />}></Route>
      </Route>
      <Route element={<BlogLayout />}>
        <Route path="/blogHome" element={<AuthLayout authentication={true}><BlogHome /></AuthLayout>}></Route>
        <Route path="/allPost" element={<AuthLayout authentication={true}><AllPost /></AuthLayout>}></Route>
        <Route path="/login" element={<AuthLayout authentication={false}><Login /></AuthLayout>}></Route>
        <Route path="/signUp" element={<AuthLayout authentication={false}><SignUp /></AuthLayout>}></Route>
        <Route path="/addPost" element={<AuthLayout authentication={true}><AddPost /></AuthLayout>}></Route>
        <Route path="/editPost/:id" element={<AuthLayout authentication={true}><EditPost /></AuthLayout>}></Route>
        <Route path="/post/:id" element={<AuthLayout authentication={true}><Post /></AuthLayout>}></Route>
      </Route>
    </Routes>
  );
};

export default App;
