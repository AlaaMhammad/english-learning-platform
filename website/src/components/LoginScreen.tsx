import { BookOpen } from 'lucide-react';
import { Button } from './ui/button';

interface LoginScreenProps {
  onLogin: () => void;
  isLoading: boolean;
}

export function LoginScreen({ onLogin, isLoading }: LoginScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4" dir="rtl">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <BookOpen className="w-10 h-10 text-white" />
        </div>
        
        <h1 className="text-2xl mb-2">تعلم الإنجليزية</h1>
        <p className="text-gray-600 mb-8">
          العب ألعاب ممتعة وتعلم اللغة الإنجليزية بسهولة!
        </p>

        <div className="space-y-4">
          <Button
            onClick={onLogin}
            disabled={isLoading}
            className="w-full gap-2 py-6"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                جاري تسجيل الدخول...
              </>
            ) : (
              <div className="flex items-center justify-center w-full gap-3">
                <span>الدخول ب Gmail</span>
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
              </div>
            )}
          </Button>

          <div className="text-xs text-gray-500 space-y-1">
            <p>✓ احفظ تقدمك عبر جميع الأجهزة</p>
            <p>✓ تتبع نقاطك وإنجازاتك</p>
            <p>✓ تسجيل دخول آمن وسريع</p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <h3 className="text-sm mb-4">ما ستتعلمه:</h3>
          <div className="grid grid-cols-2 gap-3 text-xs text-gray-600">
            <div className="bg-blue-50 rounded-lg p-3">
              <p className="font-medium text-blue-900 mb-1">مطابقة الكلمات</p>
              <p>تعلم معاني الكلمات</p>
            </div>
            <div className="bg-green-50 rounded-lg p-3">
              <p className="font-medium text-green-900 mb-1">املأ الفراغ</p>
              <p>تطبيق القواعد</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-3">
              <p className="font-medium text-purple-900 mb-1">الترجمة</p>
              <p>فهم المعاني</p>
            </div>
            <div className="bg-pink-50 rounded-lg p-3">
              <p className="font-medium text-pink-900 mb-1">ترتيب الحروف</p>
              <p>تحسين الهجاء</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}