
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const HomePage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg text-center">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">대한필러학회 스마트 운영 플랫폼</h1>
      <p className="text-lg text-gray-600 mb-8">
        회원, 강사, 협찬사 관리를 위한 통합 플랫폼에 오신 것을 환영합니다.
      </p>
      <div className="space-x-4">
        {user ? (
          <Link
            to="/lectures"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-transform transform hover:scale-105"
          >
            강의 자료실 바로가기
          </Link>
        ) : (
          <Link
            to="/login"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-transform transform hover:scale-105"
          >
            로그인하여 시작하기
          </Link>
        )}
      </div>
    </div>
  );
};

export default HomePage;
