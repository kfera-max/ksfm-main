import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const registerSchema = z.object({
  email: z.string().email({ message: "유효한 이메일 주소를 입력해주세요." }),
  password: z.string().min(6, { message: "비밀번호는 최소 6자 이상이어야 합니다." }),
  confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
  message: "비밀번호가 일치하지 않습니다.",
  path: ["confirmPassword"],
});

const loginSchema = z.object({
    email: z.string().email({ message: "유효한 이메일 주소를 입력해주세요." }),
    password: z.string().min(1, { message: "비밀번호를 입력해주세요." }),
});


type RegisterFormData = z.infer<typeof registerSchema>;
type LoginFormData = z.infer<typeof loginSchema>;
// FIX: Use an intersection type to make confirmPassword optional but always present in the type, resolving type errors.
type FormData = LoginFormData & { confirmPassword?: string };

interface AuthFormProps {
  formType: 'login' | 'register';
  onSubmit: (data: {email: string, password: string}) => Promise<void>;
}

const AuthForm: React.FC<AuthFormProps> = ({ formType, onSubmit }) => {
  const isRegister = formType === 'register';
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(isRegister ? registerSchema : loginSchema),
  });

  const handleFormSubmit: SubmitHandler<FormData> = async (data) => {
    setIsLoading(true);
    await onSubmit({email: data.email, password: data.password});
    setIsLoading(false);
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg w-full">
        <h2 className="text-2xl font-bold text-center mb-6">{isRegister ? '회원가입' : '로그인'}</h2>
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">이메일</label>
                <input
                    type="email"
                    {...register('email')}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">비밀번호</label>
                <input
                    type="password"
                    {...register('password')}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
                 {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
            </div>
            {isRegister && (
                <div>
                     <label className="block text-sm font-medium text-gray-700">비밀번호 확인</label>
                    <input
                        type="password"
                        // FIX: Removed unnecessary and incorrect type assertion. 'confirmPassword' is now a valid key of FormData.
                        {...register('confirmPassword')}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                    {/* FIX: This access is now type-safe due to the change in FormData's definition. */}
                    {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>}
                </div>
            )}
             <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
             >
                {isLoading ? '처리 중...' : (isRegister ? '가입하기' : '로그인')}
             </button>
        </form>
    </div>
  );
};

export default AuthForm;