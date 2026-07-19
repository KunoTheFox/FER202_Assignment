/* ============================================
   Header.jsx - Main Header Wrapper
   - Decides whether to show Public or Manager header based on the URL
   ============================================ */

import React from 'react';
import { useLocation } from 'react-router-dom';
import PublicHeader from './PublicHeader';
import ManagerHeader from './ManagerHeader';

function Header() {
  const location = useLocation();
  
  // If the current URL starts with /manager, show the Manager Header
  const isManagerPage = location.pathname.startsWith('/manager');
  
  // Don't show any header on the login page to keep it clean
  if (location.pathname === '/login') {
    return null;
  }

  return isManagerPage ? <ManagerHeader /> : <PublicHeader />;
}

export default Header;
