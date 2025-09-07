
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../api/supabaseClient';
import AuthForm from '../components/auth/AuthForm';

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  
  return (
    <div className="max-w-md mx-auto">
      <AuthForm
        formType="register"
        onSubmit={async (data) => {
          const { error } = await supabase.auth.signUp(data);
          if (error) {
            alert(error.message);
          } else {
            alert('가입이 완료되었습니다. 로그인 페이지로 이동합니다.');
            navigate('/login');
          }
        }}
      />
      <p className="text-center mt-4">
        이미 계정이 있으신가요? <Link to="/login" className="text-blue-600 hover:underline">로그인</Link>
      </p>
    </div>
  );
};

export default RegisterPage;
