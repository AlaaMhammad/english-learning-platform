import { useState, useEffect } from 'react';
import { auth, db } from './firebase';
import { onAuthStateChanged, signOut, User, deleteUser, EmailAuthProvider, reauthenticateWithCredential } from "firebase/auth";
import { doc, onSnapshot, updateDoc, setDoc, deleteDoc } from "firebase/firestore";
import { BookOpen, Home, Trophy, LogOut, Trash2, Shield } from 'lucide-react';

import AuthScreen from './components/AuthScreen';
import { GameMenu } from './components/GameMenu';
import { WordMatchGame } from './components/WordMatchGame';
import { FillBlankGame } from './components/FillBlankGame';
import { TranslationGame } from './components/TranslationGame';
import { LetterScrambleGame } from './components/LetterScrambleGame';
import { ScoreBoard } from './components/ScoreBoard';
import { ProfileEdit } from './components/ProfileEdit';
import { DeleteAccountGuide } from './components/DeleteAccountGuide';
import { LandingPage } from './components/LandingPage';
import { PrivacyPolicy } from './components/PrivacyPolicy';

export type GameType = 'menu' | 'wordMatch' | 'fillBlank' | 'translation' | 'letterScramble' | 'profile' | 'deleteGuide';
export type ViewType = 'landing' | 'auth' | 'app' | 'privacy' | 'deleteGuide';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState<ViewType>('landing');
  const [currentGame, setCurrentGame] = useState<GameType>('menu');
  const [scores, setScores] = useState({
    wordMatch: 0,
    fillBlank: 0,
    translation: 0,
    letterScramble: 0
  });
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteError, setDeleteError] = useState('');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (!user) return;

    const scoreRef = doc(db, "scores", user.uid);
    const unsub = onSnapshot(scoreRef, (snap) => {
      if (snap.exists()) {
        setScores(snap.data() as typeof scores);
      } else {
        setDoc(scoreRef, { wordMatch: 0, fillBlank: 0, translation: 0, letterScramble: 0 });
        setScores({ wordMatch: 0, fillBlank: 0, translation: 0, letterScramble: 0 });
      }
    });

    return unsub;
  }, [user]);

  const addScore = async (game: keyof typeof scores, points: number) => {
    if (!user) return;
    const newScore = scores[game] + points;
    setScores(prev => ({ ...prev, [game]: newScore }));
    await updateDoc(doc(db, "scores", user.uid), { [game]: newScore });
  };

  const handleDeleteAccount = async () => {
    if (!user || !user.email) return;
    
    if (!deletePassword.trim()) {
      setDeleteError('يرجى إدخال كلمة المرور للتأكيد');
      return;
    }
    
    setDeleting(true);
    setDeleteError('');
    
    try {
      // إعادة المصادقة أولاً (مطلوب من Firebase للعمليات الحساسة)
      const credential = EmailAuthProvider.credential(user.email, deletePassword);
      await reauthenticateWithCredential(user, credential);
      
      // حذف بيانات المستخدم من Firestore
      await deleteDoc(doc(db, "scores", user.uid));
      
      // حذف حساب المستخدم من Firebase Auth
      await deleteUser(user);
      
      // إغلاق النافذة وتسجيل الخروج
      setShowDeleteConfirm(false);
      setDeletePassword('');
      
      // تسجيل الخروج بشكل صريح (سيتم تلقائياً لكن للتأكيد)
      await signOut(auth);
      
    } catch (error: any) {
      console.error("Error deleting account:", error);
      
      if (error.code === 'auth/wrong-password') {
        setDeleteError('كلمة المرور غير صحيحة');
      } else if (error.code === 'auth/too-many-requests') {
        setDeleteError('محاولات كثيرة. يرجى المحاولة لاحقاً');
      } else {
        setDeleteError('حدث خطأ أثناء حذف الحساب. يرجى المحاولة مرة أخرى.');
      }
      setDeleting(false);
    }
  };

  const renderGame = () => {
    switch (currentGame) {
      case 'wordMatch':     return <WordMatchGame     onBack={() => setCurrentGame('menu')} onScore={(p) => addScore('wordMatch', p)} />;
      case 'fillBlank':     return <FillBlankGame     onBack={() => setCurrentGame('menu')} onScore={(p) => addScore('fillBlank', p)} />;
      case 'translation':   return <TranslationGame   onBack={() => setCurrentGame('menu')} onScore={(p) => addScore('translation', p)} />;
      case 'letterScramble':return <LetterScrambleGame onBack={() => setCurrentGame('menu')} onScore={(p) => addScore('letterScramble', p)} />;
      case 'profile':       return <ProfileEdit        onBack={() => setCurrentGame('menu')} />;
      case 'deleteGuide':   return <DeleteAccountGuide onBack={() => setCurrentGame('menu')} />;
      default:              return <GameMenu onSelectGame={setCurrentGame} />;
    }
  };

  const total = Object.values(scores).reduce((a, b) => a + b, 0);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="animate-spin w-16 h-16 border-8 border-purple-600 rounded-full border-t-transparent"></div>
    </div>;
  }

  // Landing Page - shown first to all users
  if (currentView === 'landing') {
    return <LandingPage 
      onGetStarted={() => setCurrentView('auth')} 
      onPrivacyPolicy={() => setCurrentView('privacy')}
      onDeleteGuide={() => setCurrentView('deleteGuide')}
    />;
  }

  // Privacy Policy Page
  if (currentView === 'privacy') {
    return <PrivacyPolicy onBack={() => setCurrentView('landing')} />;
  }

  // Delete Guide Page (accessible from landing)
  if (currentView === 'deleteGuide' && !user) {
    return <DeleteAccountGuide onBack={() => setCurrentView('landing')} />;
  }

  // Auth Screen
  if (currentView === 'auth') {
    return <AuthScreen onBack={() => setCurrentView('landing')} />;
  }

  // If user is logged in, show app
  if (user && currentView !== 'app') {
    setCurrentView('app');
  }

  if (!user) {
    setCurrentView('landing');
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50" dir="rtl">
      <header className="bg-white shadow-lg sticky top-0 z-10">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
               <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div className="text-right">
                <h1 className="text-2xl font-bold">تعلم الإنجليزية</h1>
                <button 
                  onClick={() => setCurrentGame('profile')}
                  className="text-sm text-purple-600 hover:text-purple-800 hover:underline"
                >
                  {user.displayName || user.email?.split('@')[0]}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">

              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-100 rounded-lg ml-3">
                <Trophy className="w-4 h-4 text-amber-600" />
                <span className="text-2xl font-bold text-amber-900">{total}</span>
              </div>

              {currentGame !== 'menu' && (
                <button onClick={() => setCurrentGame('menu')}   className="flex items-center justify-center w-9 h-9 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors active:scale-95"
                  title="الصفحة الرئيسية"
                >
                  <Home className="w-4 h-4" />
                </button>
              )}

              <button 
                onClick={() => setShowDeleteConfirm(true)} 
                className="flex items-center justify-center w-9 h-9 bg-orange-100 hover:bg-orange-200 rounded-lg transition-colors active:scale-95"
                title="حذف الحساب"
              >
                <Trash2 className="w-4 h-4 text-orange-600" />
              </button>

              <button 
                onClick={() => setCurrentView('privacy')} 
                className="flex items-center justify-center w-9 h-9 bg-blue-100 hover:bg-blue-200 rounded-lg transition-colors active:scale-95"
                title="سياسة الخصوصية"
              >
                <Shield className="w-4 h-4 text-blue-600" />
              </button>

              <button onClick={() => signOut(auth)} className="p-3  bg-red-100 hover:bg-red-200 flex items-center justify-center  w-9 h-9 rounded-lg transition">
                <LogOut className="w-4 h-4 text-red-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="p-6">
        {currentGame === 'menu' && <div className="mb-8"><ScoreBoard scores={scores} /></div>}
        {renderGame()}
      </main>

      {/* Delete Account Confirmation Dialog */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" dir="rtl">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-8 h-8 text-red-600" />
              </div>
              <h2 className="text-2xl mb-2">حذف الحساب</h2>
              <p className="text-gray-600">
                هل أنت متأكد من رغبتك في حذف حسابك؟
              </p>
            </div>

            <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-red-800 text-center">
                ⚠️ تحذير: سيتم حذف جميع بياناتك ونقاطك بشكل نهائي ولا يمكن استرجاعها!
              </p>
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setCurrentGame('deleteGuide');
                }}
                className="mt-3 w-full text-sm text-blue-700 hover:text-blue-900 underline"
              >
                كيف أحذف حسابي؟ (شرح مفصل)
              </button>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium mb-2 text-gray-700">
                أدخل كلمة المرور للتأكيد:
              </label>
              <input
                type="password"
                value={deletePassword}
                onChange={(e) => {
                  setDeletePassword(e.target.value);
                  setDeleteError('');
                }}
                placeholder="كلمة المرور"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
                dir="ltr"
                disabled={deleting}
              />
              {deleteError && (
                <p className="text-sm text-red-600 mt-2 text-center">{deleteError}</p>
              )}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setDeletePassword('');
                  setDeleteError('');
                }}
                disabled={deleting}
                className="flex-1 px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition disabled:opacity-50"
              >
                إلغاء
              </button>
              <button
                onClick={handleDeleteAccount}
                disabled={deleting}
                className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {deleting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    جاري الحذف...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" />
                    حذف نهائي
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}