
import React, { useState } from 'react';
import LectureUploadForm from '../components/lectures/LectureUploadForm';
import LectureList from '../components/lectures/LectureList';

const LecturesPage: React.FC = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleUploadSuccess = () => {
    setRefreshKey(prevKey => prevKey + 1);
  };

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">강의 자료실</h1>
        <p className="text-gray-600">강의록 또는 CV를 업로드하고 관리하세요.</p>
      </div>
      <LectureUploadForm onUploadSuccess={handleUploadSuccess} />
      <LectureList key={refreshKey} />
    </div>
  );
};

export default LecturesPage;
