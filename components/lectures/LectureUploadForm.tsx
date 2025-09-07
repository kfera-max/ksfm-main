
import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../api/supabaseClient';
import { generateSummaryAndKeywords } from '../../api/geminiService';

interface IFormInput {
  title: string;
  summary: string;
  file: FileList;
}

interface LectureUploadFormProps {
  onUploadSuccess: () => void;
}

const LectureUploadForm: React.FC<LectureUploadFormProps> = ({ onUploadSuccess }) => {
  const { user } = useAuth();
  const { register, handleSubmit, formState: { errors }, reset } = useForm<IFormInput>();
  const [isUploading, setIsUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const onSubmit: SubmitHandler<IFormInput> = async (data) => {
    if (!user) {
      setStatusMessage('로그인이 필요합니다.');
      setIsError(true);
      return;
    }
    if (!data.file || data.file.length === 0) {
      setStatusMessage('업로드할 파일을 선택해주세요.');
      setIsError(true);
      return;
    }

    setIsUploading(true);
    setIsError(false);
    setStatusMessage('업로드를 시작합니다...');

    const file = data.file[0];
    const fileExt = file.name.split('.').pop();
    const fileName = `${user.id}/${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;

    try {
      // 1. Upload file to Supabase Storage
      setStatusMessage('파일을 스토리지에 업로드 중입니다...');
      const { error: uploadError } = await supabase.storage
        .from('lectures')
        .upload(filePath, file);

      if (uploadError) throw new Error(`파일 업로드 실패: ${uploadError.message}`);
      
      const { data: { publicUrl } } = supabase.storage.from('lectures').getPublicUrl(filePath);

      // 2. Insert initial record into 'lectures' table
      setStatusMessage('데이터베이스에 정보를 저장 중입니다...');
      const { data: lectureData, error: insertError } = await supabase
        .from('lectures')
        .insert({
          title: data.title,
          original_summary_text: data.summary,
          file_url: publicUrl,
          uploader_id: user.id,
        })
        .select()
        .single();
      
      if (insertError) throw new Error(`데이터베이스 저장 실패: ${insertError.message}`);
      
      // 3. Call Gemini API
      setStatusMessage('Gemini AI가 내용을 요약하고 있습니다...');
      const geminiResult = await generateSummaryAndKeywords(data.summary);

      // 4. Update the record with Gemini data
      setStatusMessage('AI 분석 결과를 저장 중입니다...');
      const { error: updateError } = await supabase
        .from('lectures')
        .update({
          gemini_summary: geminiResult.summary,
          gemini_keywords: geminiResult.keywords,
        })
        .eq('id', lectureData.id);

      if (updateError) throw new Error(`AI 분석 결과 업데이트 실패: ${updateError.message}`);
      
      setStatusMessage('업로드가 성공적으로 완료되었습니다!');
      reset();
      onUploadSuccess();

    } catch (error: any) {
      setStatusMessage(`오류 발생: ${error.message}`);
      setIsError(true);
    } finally {
      setIsUploading(false);
      setTimeout(() => setStatusMessage(''), 5000);
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">강의록 / CV 업로드</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">제목</label>
          <input
            id="title"
            type="text"
            {...register('title', { required: '제목을 입력해주세요.' })}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
          {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
        </div>
        <div>
          <label htmlFor="summary" className="block text-sm font-medium text-gray-700">콘텐츠 핵심 요약 (AI 분석용)</label>
          <textarea
            id="summary"
            rows={5}
            {...register('summary', { required: '핵심 요약을 입력해주세요.' })}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="이곳에 강의록이나 CV의 핵심 내용을 200자 이상으로 요약하여 입력해주세요. 이 내용을 기반으로 AI가 자동으로 요약 및 키워드를 추출합니다."
          />
          {errors.summary && <p className="text-red-500 text-xs mt-1">{errors.summary.message}</p>}
        </div>
        <div>
          <label htmlFor="file" className="block text-sm font-medium text-gray-700">PDF 파일</label>
          <input
            id="file"
            type="file"
            accept=".pdf"
            {...register('file', { required: 'PDF 파일을 선택해주세요.' })}
            className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
          {errors.file && <p className="text-red-500 text-xs mt-1">{errors.file.message}</p>}
        </div>
        <div>
          <button
            type="submit"
            disabled={isUploading}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
          >
            {isUploading ? '업로드 중...' : '업로드 및 AI 분석 시작'}
          </button>
        </div>
      </form>
      {statusMessage && (
        <div className={`mt-4 text-center p-3 rounded-md text-sm ${isError ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
          {statusMessage}
        </div>
      )}
    </div>
  );
};

export default LectureUploadForm;
