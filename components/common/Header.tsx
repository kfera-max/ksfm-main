
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../api/supabaseClient';

const Header: React.FC = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-blue-600">
              대한필러학회
            </Link>
          </div>
          <nav className="hidden md:flex md:items-center md:space-x-8">
            <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors">홈</Link>
            {user && <Link to="/lectures" className="text-gray-600 hover:text-blue-600 transition-colors">강의 자료실</Link>}
            {user && <Link to="/my-page" className="text-gray-600 hover:text-blue-600 transition-colors">마이페이지</Link>}
          </nav>
          <div className="flex items-center">
            {!loading && (
              user ? (
                <button
                  onClick={handleLogout}
                  className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors"
                >
                  로그아웃
                </button>
              ) : (
                <div className="space-x-2">
                   <Link to="/login" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors">
                    로그인
                   </Link>
                   <Link to="/register" className="text-gray-600 bg-gray-200 px-4 py-2 rounded-md hover:bg-gray-300 transition-colors">
                    회원가입
                   </Link>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
