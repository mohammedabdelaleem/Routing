import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import 'bootstrap/dist/css/bootstrap.min.css';

import App from './App.tsx'
import { BrowserRouter, Route, Routes } from 'react-router/internal/react-server-client'
import About from './pages/about/index.tsx'
import ContactUs from './pages/contactus/index.tsx'
import Layout from './components/Layout/Layout.tsx'
import NotFound from './components/NotFound.tsx';
import Profile from './pages/profile/Profile.tsx';
import Blog from './pages/blog/index.tsx';
import Post from './pages/blog/components/Post.tsx';
import EditPost from './pages/blog/components/EditPost.tsx';
import AuthGuard from './components/AuthGuard.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route element={<AuthGuard loggedIn={false} />}>

      <Route path="/" element={<Layout />}>
        <Route index element={<App />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<ContactUs appname="My Routing" />} />
        <Route path="profile" element={<Profile />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:id" element={<Post />} />
        <Route path="blog/:id/edit" element={<EditPost />} />
      </Route>
    

        <Route path="*" element={<NotFound />} />
          </Route>
    </Routes>
  </BrowserRouter>
  </StrictMode>,
)
