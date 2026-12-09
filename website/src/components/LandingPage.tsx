import { BookOpen, Trophy, Gamepad2, Shield, Trash2, Star, CheckCircle, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';

interface LandingPageProps {
  onGetStarted: () => void;
  onPrivacyPolicy: () => void;
  onDeleteGuide: () => void;
}

export function LandingPage({ onGetStarted, onPrivacyPolicy, onDeleteGuide }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50" dir="rtl">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <BookOpen className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl">تعلم الإنجليزية</h1>
                <p className="text-xs text-gray-600">تعلم باللعب والمرح</p>
              </div>
            </div>
            <Button 
              onClick={onGetStarted}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg"
            >
              ابدأ الآن
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-12 md:py-20">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full mb-6">
            <Star className="w-4 h-4" />
            <span className="text-sm">التطبيق التعليمي الأفضل للغة الإنجليزية</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            تعلم اللغة الإنجليزية
            <br />
            بطريقة ممتعة وتفاعلية
          </h2>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            تطبيق تعليمي مجاني بالكامل يساعدك على تطوير مهاراتك في اللغة الإنجليزية من خلال ألعاب تفاعلية ممتعة وتحديات شيقة
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              onClick={onGetStarted}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-xl text-lg px-8 py-6"
            >
              ابدأ التعلم مجاناً
              <ArrowLeft className="w-5 h-5 mr-2" />
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {/* Feature 1 */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-blue-100 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4">
              <Gamepad2 className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl mb-2">ألعاب تفاعلية</h3>
            <p className="text-gray-600 leading-relaxed">
              4 أنواع من الألعاب التعليمية: مطابقة الكلمات، املأ الفراغ، الترجمة، وترتيب الحروف
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-purple-100 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
              <Trophy className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl mb-2">نظام النقاط</h3>
            <p className="text-gray-600 leading-relaxed">
              تتبع تقدمك واجمع النقاط في كل لعبة. تحفيز مستمر لتحسين مهاراتك اللغوية
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-pink-100 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center mb-4">
              <BookOpen className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl mb-2">محتوى تعليمي</h3>
            <p className="text-gray-600 leading-relaxed">
              كلمات وجمل مختارة بعناية لتطوير مهاراتك اللغوية بشكل تدريجي وفعال
            </p>
          </div>

          {/* Feature 4 */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-green-100 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-4">
              <CheckCircle className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl mb-2">مجاني 100%</h3>
            <p className="text-gray-600 leading-relaxed">
              بدون إعلانات، بدون اشتراكات، بدون رسوم مخفية. التعلم متاح للجميع مجاناً
            </p>
          </div>
        </div>

        {/* Games Section */}
        <div className="mb-16">
          <h3 className="text-3xl text-center mb-8">الألعاب التعليمية</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Game 1 */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border-2 border-blue-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 text-white">
                  <span className="text-2xl">🎯</span>
                </div>
                <div>
                  <h4 className="text-xl mb-2">مطابقة الكلمات</h4>
                  <p className="text-gray-700 leading-relaxed">
                    طابق الكلمات الإنجليزية مع معانيها العربية الصحيحة وعزز مفرداتك
                  </p>
                </div>
              </div>
            </div>

            {/* Game 2 */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border-2 border-purple-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0 text-white">
                  <span className="text-2xl">✍️</span>
                </div>
                <div>
                  <h4 className="text-xl mb-2">املأ الفراغ</h4>
                  <p className="text-gray-700 leading-relaxed">
                    أكمل الجمل بالكلمات المناسبة وطور فهمك للسياق اللغوي
                  </p>
                </div>
              </div>
            </div>

            {/* Game 3 */}
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl p-6 border-2 border-pink-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-pink-600 rounded-lg flex items-center justify-center flex-shrink-0 text-white">
                  <span className="text-2xl">🌍</span>
                </div>
                <div>
                  <h4 className="text-xl mb-2">اختر الترجمة</h4>
                  <p className="text-gray-700 leading-relaxed">
                    اختر الترجمة الصحيحة للكلمات والجمل من بين عدة خيارات
                  </p>
                </div>
              </div>
            </div>

            {/* Game 4 */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border-2 border-green-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0 text-white">
                  <span className="text-2xl">🔤</span>
                </div>
                <div>
                  <h4 className="text-xl mb-2">ترتيب الحروف</h4>
                  <p className="text-gray-700 leading-relaxed">
                    رتب الحروف المبعثرة لتكوين الكلمة الصحيحة وتحدى نفسك
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl border-2 border-purple-100 mb-16">
          <h3 className="text-3xl text-center mb-8">لماذا تطبيق تعلم الإنجليزية؟</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⚡</span>
              </div>
              <h4 className="text-xl mb-2">سريع وفعال</h4>
              <p className="text-gray-600">
                تعلم في أي وقت وأي مكان بجلسات قصيرة وممتعة
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎮</span>
              </div>
              <h4 className="text-xl mb-2">ممتع وتفاعلي</h4>
              <p className="text-gray-600">
                تعلم من خلال الألعاب والتحديات بدلاً من الطرق التقليدية
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📊</span>
              </div>
              <h4 className="text-xl mb-2">تتبع التقدم</h4>
              <p className="text-gray-600">
                راقب تطورك وإنجازاتك من خلال نظام النقاط المتقدم
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl p-8 md:p-12 text-white text-center shadow-2xl">
          <h3 className="text-3xl md:text-4xl mb-4">
            هل أنت مستعد للبدء؟
          </h3>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            انضم الآن وابدأ رحلتك في تعلم اللغة الإنجليزية بطريقة ممتعة وتفاعلية. مجاناً بالكامل!
          </p>
          <Button 
            onClick={onGetStarted}
            size="lg"
            className="bg-white text-purple-600 hover:bg-gray-100 shadow-xl text-xl px-10 py-7"
          >
            سجّل الآن مجاناً
            <ArrowLeft className="w-6 h-6 mr-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* About */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg">تعلم الإنجليزية</h4>
              </div>
              <p className="text-gray-600 leading-relaxed">
                تطبيق تعليمي تفاعلي يساعدك على تطوير مهاراتك في اللغة الإنجليزية بطريقة ممتعة وفعالة
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg mb-4">روابط سريعة</h4>
              <ul className="space-y-3">
                <li>
                  <button 
                    onClick={onGetStarted}
                    className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    ابدأ التعلم
                  </button>
                </li>
                <li>
                  <button 
                    onClick={onPrivacyPolicy}
                    className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2"
                  >
                    <Shield className="w-4 h-4" />
                    سياسة الخصوصية
                  </button>
                </li>
                <li>
                  <button 
                    onClick={onDeleteGuide}
                    className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    دليل حذف الحساب
                  </button>
                </li>
              </ul>
            </div>

            {/* Privacy & Security */}
            <div>
              <h4 className="text-lg mb-4">الخصوصية والأمان</h4>
              <div className="space-y-3 text-gray-600">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>نحترم خصوصيتك ونحمي بياناتك</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>بدون إعلانات أو تتبع تجاري</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>يمكنك حذف حسابك في أي وقت</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>آمن للأطفال (بإشراف ولي الأمر)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-200 pt-8 text-center">
            <p className="text-gray-600 mb-2">
              © 2025 تعلم الإنجليزية. جميع الحقوق محفوظة.
            </p>
            <p className="text-sm text-gray-500 mb-2">
              تطبيق تعليمي مجاني مصمم بحب لمساعدتك على تعلم اللغة الإنجليزية
            </p>
            <p className="text-xs text-gray-400 mb-4">
              <a href="https://tajegroup.store/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
                https://tajegroup.store/
              </a>
            </p>
            <div className="flex items-center justify-center gap-4 mt-4 text-sm">
              <button 
                onClick={onPrivacyPolicy}
                className="text-blue-600 hover:underline"
              >
                سياسة الخصوصية
              </button>
              <span className="text-gray-400">•</span>
              <button 
                onClick={onDeleteGuide}
                className="text-blue-600 hover:underline"
              >
                دليل حذف الحساب
              </button>
              <span className="text-gray-400">•</span>
              <span className="text-gray-500">
                support@tajegroup.store
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}