
import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../api/supabaseClient';
import { Profile } from '../types';

const MyPage: React.FC = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      if (user) {
        try {
          setLoading(true);
          const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single();

          if (error) throw error;
          if (data) setProfile(data);
        } catch (error: any) {
          console.error("Error fetching profile:", error.message);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchProfile();
  }, [user]);

  if (loading) {
    return (
        <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
        </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-4">마이페이지</h1>
      {profile ? (
        <div className="space-y-4">
          <div className="flex items-center">
            <span className="font-semibold text-gray-600 w-32">이메일</span>
            <span className="text-gray-800">{profile.email}</span>
          </div>
          <div className="flex items-center">
            <span className="font-semibold text-gray-600 w-32">회원 등급</span>
            <span className="bg-blue-100 text-blue-800 text-sm font-medium mr-2 px-2.5 py-0.5 rounded">
              {profile.membership_tier}
            </span>
          </div>
        </div>
      ) : (
        <p className="text-center text-gray-500">프로필 정보를 불러올 수 없습니다.</p>
      )}
    </div>
  );
};

export default MyPage;
