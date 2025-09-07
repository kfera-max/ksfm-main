
import React, { useState, useEffect } from 'react';
import { supabase } from '../../api/supabaseClient';
import { Lecture } from '../../types';

const LectureList: React.FC = () => {
  const [lectures, setLectures] = useState<Lecture[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLectures = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('lectures')
          .select(`
            *,
            profiles ( email )
          `)
          .order('created_at', { ascending: false });

        if (error) throw error;
        setLectures(data as Lecture[]);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLectures();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-10">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
        <p className="mt-4 text-gray-600">강의 목록을 불러오는 중...</p>
      </div>
    );
  }

  if (error) {
    return <div className="text-center py-10 text-red-500">오류가 발생했습니다: {error}</div>;
  }

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">업로드된 자료 목록</h2>
      {lectures.length === 0 ? (
        <p className="text-center text-gray-500 py-10">업로드된 자료가 없습니다.</p>
      ) : (
        <div className="space-y-6">
          {lectures.map((lecture) => (
            <div key={lecture.id} className="border p-6 rounded-lg hover:shadow-md transition-shadow">
              <h3 className="text-xl font-semibold text-blue-700">{lecture.title}</h3>
              <p className="text-sm text-gray-500 mt-1">
                업로더: {lecture.profiles?.email || '알 수 없음'} | 등록일: {new Date(lecture.created_at).toLocaleDateString()}
              </p>
              {lecture.gemini_summary ? (
                <div className="mt-4 bg-gray-50 p-4 rounded-md">
                  <h4 className="font-semibold text-gray-700">AI 요약</h4>
                  <p className="text-gray-600 mt-1">{lecture.gemini_summary}</p>
                  <div className="mt-3">
                    <h5 className="font-semibold text-gray-700">AI 추출 키워드</h5>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {lecture.gemini_keywords?.map((keyword, index) => (
                        <span key={index} className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-4 bg-yellow-50 p-4 rounded-md text-yellow-800 text-sm">
                  AI 분석이 아직 완료되지 않았거나 진행 중입니다.
                </div>
              )}
               <div className="mt-4">
                 <a 
                   href={lecture.file_url} 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="text-blue-600 hover:underline font-medium text-sm"
                 >
                   원본 파일 보기
                 </a>
               </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LectureList;
