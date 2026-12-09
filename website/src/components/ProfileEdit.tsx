import { useState } from 'react';
import { User, Shield, Mail, Lock, Save, ArrowLeft } from 'lucide-react';
import { auth } from '../firebase';
import { updateProfile, updateEmail, updatePassword, EmailAuthProvider, reauthenticateWithCredential } from 'firebase/auth';

interface ProfileEditProps {
  onBack: () => void;
}

export function ProfileEdit({ onBack }: ProfileEditProps) {
  const user = auth.currentUser;
  
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  
  const [showPasswordSection, setShowPasswordSection] = useState(false);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // تحديث الاسم
      if (displayName !== user.displayName) {
        await updateProfile(user, { displayName });
      }

      // تحديث البريد الإلكتروني
      if (email !== user.email && user.email) {
        if (!currentPassword) {
          setError('يرجى إدخال كلمة المرور الحالية لتحديث البريد الإلكتروني');
          setLoading(false);
          return;
        }
        
        // إعادة المصادقة
        const credential = EmailAuthProvider.credential(user.email, currentPassword);
        await reauthenticateWithCredential(user, credential);
        await updateEmail(user, email);
      }

      // تحديث كلمة المرور
      if (newPassword) {
        if (!currentPassword) {
          setError('يرجى إدخال كلمة المرور الحالية');
          setLoading(false);
          return;
        }

        if (newPassword !== confirmPassword) {
          setError('كلمتا المرور الجديدتان غير متطابقتين');
          setLoading(false);
          return;
        }

        if (newPassword.length < 6) {
          setError('كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل');
          setLoading(false);
          return;
        }

        // إعادة المصادقة
        if (user.email) {
          const credential = EmailAuthProvider.credential(user.email, currentPassword);
          await reauthenticateWithCredential(user, credential);
          await updatePassword(user, newPassword);
        }
        
        // مسح حقول كلمة المرور بعد النجاح
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        setShowPasswordSection(false);
      }

      setSuccess('تم تحديث البروفايل بنجاح! ✅');
      
    } catch (err: any) {
      console.error('Error updating profile:', err);
      
      if (err.code === 'auth/wrong-password') {
        setError('كلمة المرور الحالية غير صحيحة');
      } else if (err.code === 'auth/email-already-in-use') {
        setError('البريد الإلكتروني مستخدم من قبل حساب آخر');
      } else if (err.code === 'auth/invalid-email') {
        setError('البريد الإلكتروني غير صالح');
      } else if (err.code === 'auth/requires-recent-login') {
        setError('يرجى تسجيل الخروج وإعادة تسجيل الدخول ثم المحاولة مرة أخرى');
      } else {
        setError('حدث خطأ أثناء التحديث. يرجى المحاولة مرة أخرى.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6" dir="rtl">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-md p-6 border">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6 pb-4 border-b">
            <button 
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl">تعديل البروفايل</h1>
            </div>
          </div>

          {/* Success/Error Messages */}
          {success && (
            <div className="mb-6 p-4 bg-green-50 border-2 border-green-200 rounded-lg text-green-800 text-center">
              {success}
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-lg text-red-800 text-center">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleUpdateProfile} className="space-y-6">
            {/* Display Name */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 flex items-center gap-2">
                <User className="w-4 h-4" />
                الاسم
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="أدخل اسمك"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                البريد الإلكتروني
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                dir="ltr"
              />
            </div>

            {/* Current Password (if changing email) */}
            {email !== user?.email && (
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  كلمة المرور الحالية (للتأكيد)
                </label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="أدخل كلمة المرور الحالية"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                  dir="ltr"
                />
              </div>
            )}

            {/* Password Change Section */}
            <div className="border-t pt-6">
              <button
                type="button"
                onClick={() => setShowPasswordSection(!showPasswordSection)}
                className="flex items-center gap-2 text-purple-600 hover:text-purple-800 font-medium mb-4"
              >
                <Shield className="w-5 h-5" />
                {showPasswordSection ? 'إخفاء تغيير كلمة المرور' : 'تغيير كلمة المرور'}
              </button>

              {showPasswordSection && (
                <div className="space-y-4 bg-purple-50 p-4 rounded-lg">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">
                      كلمة المرور الحالية
                    </label>
                    <input
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="أدخل كلمة المرور الحالية"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                      dir="ltr"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">
                      كلمة المرور الجديدة
                    </label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="أدخل كلمة المرور الجديدة (6 أحرف على الأقل)"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                      dir="ltr"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">
                      تأكيد كلمة المرور الجديدة
                    </label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="أعد إدخال كلمة المرور الجديدة"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                      dir="ltr"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-4 rounded-lg hover:opacity-90 transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  جاري الحفظ...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  حفظ التغييرات
                </>
              )}
            </button>
          </form>

          {/* Info Box */}
          <div className="mt-6 bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              💡 <strong>ملاحظة:</strong> عند تغيير البريد الإلكتروني أو كلمة المرور، ستحتاج إلى إدخال كلمة المرور الحالية للتأكيد.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
