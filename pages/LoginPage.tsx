
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../api/supabaseClient';
import AuthForm from '../components/auth/AuthForm';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-md mx-auto">
       <AuthForm
        formType="login"
        onSubmit={async (data) => {
          const { error } = await supabase.auth.signInWithPassword(data);
          if (error) {
            alert(error.message);
          } else {
            navigate('/my-page');
          }
        }}
      />
       <p className="text-center mt-4">
         계정이 없으신가요? <Link to="/register" className="text-blue-600 hover:underline">회원가입</Link>
       </p>
    </div>
  );
};

export default LoginPage;
