import { ArrowRight, AlertTriangle, Trash2, Lock, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import loginScreenImage from 'figma:asset/d0d3cafd37f216d9e66ea95358c4327d333cb596.png';
import deleteButtonImage from 'figma:asset/1945f4911d4abd09527cf12839018b2a2fcc5cb8.png';
import passwordConfirmImage from 'figma:asset/ee8e92e6c046e1c17f38bb23bf0e5ffbebb1a4a4.png';
import deleteConfirmImage from 'figma:asset/50e68cfd25424eb7edb50bee982c5a81a30adcd7.png';

interface DeleteAccountGuideProps {
  onBack: () => void;
}

export function DeleteAccountGuide({ onBack }: DeleteAccountGuideProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          {/* Header */}
          <button 
            onClick={onBack}
            className="mb-6 text-purple-600 hover:text-purple-800 flex items-center gap-2 transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
            <span>رجوع</span>
          </button>

          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Trash2 className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl mb-3">دليل حذف الحساب</h1>
            <p className="text-gray-600">
              تعرف على كيفية حذف حسابك بشكل نهائي من تطبيق تعلم الإنجليزية
            </p>
          </div>

          {/* Important Warning */}
          <div className="bg-red-50 border-2 border-red-300 rounded-xl p-6 mb-8">
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-8 h-8 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-xl text-red-900 mb-2">تحذير هام</h2>
                <p className="text-red-800 leading-relaxed">
                  عند حذف حسابك، سيتم فقدان جميع بياناتك بشكل نهائي ولا يمكن استرجاعها. هذا يشمل:
                </p>
                <ul className="mt-3 space-y-2 text-red-800">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                    جميع النقاط والإنجازات التي حققتها
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                    تقدمك في جميع الألعاب التعليمية
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                    معلومات حسابك (البريد الإلكتروني والاسم)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                    لن تتمكن من تسجيل الدخول بنفس الحساب مرة أخرى
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Steps Section */}
          <div className="mb-8">
            <h2 className="text-2xl mb-6 text-center">خطوات حذف الحساب</h2>
            
            <div className="space-y-8">
              {/* Step 1 */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-2 border-blue-200">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 text-white">
                    <span className="text-xl">٢</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl mb-2">افتح التطبيق وسجل الدخول</h3>
                    <p className="text-gray-700 leading-relaxed">
                      تأكد من أنك مسجل الدخول إلى حسابك. ستجد اسمك أو بريدك الإلكتروني في أعلى الصفحة الرئيسية.
                    </p>
                  </div>
                </div>
                <div className="rounded-lg overflow-hidden shadow-md border-2 border-blue-300">
                  <ImageWithFallback 
                    src={loginScreenImage}
                    alt="شاشة التطبيق الرئيسية"
                    className="w-full max-w-xs mx-auto object-contain"
                  />
                </div>
              </div>

              {/* Step 2 */}
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 border-2 border-orange-200">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0 text-white">
                    <span className="text-xl">٢</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl mb-2">اضغط على زر حذف الحساب</h3>
                    <p className="text-gray-700 leading-relaxed mb-3">
                      في أعلى الصفحة، ستجد زر حذف الحساب (أيقونة سلة المهملات باللون البرتقالي). اضغط عليه لبدء عملية الحذف.
                    </p>
                    <div className="bg-orange-200/50 rounded-lg p-4 border border-orange-300">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                          <Trash2 className="w-5 h-5 text-orange-600" />
                        </div>
                        <p className="text-sm text-orange-900">
                          ابحث عن هذا الزر في الشريط العلوي للتطبيق
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="rounded-lg overflow-hidden shadow-md border-2 border-orange-300">
                  <ImageWithFallback 
                    src={deleteButtonImage}
                    alt="زر حذف الحساب"
                    className="w-full max-w-xs mx-auto object-contain"
                  />
                </div>
              </div>

              {/* Step 3 */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border-2 border-purple-200">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0 text-white">
                    <span className="text-xl">٣</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl mb-2">أدخل كلمة المرور للتأكيد</h3>
                    <p className="text-gray-700 leading-relaxed mb-3">
                      لحماية حسابك من الحذف غير المقصود، سيُطلب منك إدخال كلمة المرور الخاصة بك للتأكيد.
                    </p>
                    <div className="bg-purple-200/50 rounded-lg p-4 border border-purple-300 space-y-3">
                      <div className="flex items-start gap-3">
                        <Lock className="w-5 h-5 text-purple-700 flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-sm text-purple-900 mb-1">
                            <span className="font-bold">مهم:</span> تأكد من إدخال كلمة المرور الصحيحة
                          </p>
                          <p className="text-sm text-purple-800">
                            هذه الخطوة ضرورية للتحقق من هويتك وحماية حسابك
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="rounded-lg overflow-hidden shadow-md border-2 border-purple-300">
                  <ImageWithFallback 
                    src={deleteConfirmImage}
                    alt="شاشة إدخال كلمة المرور"
                    className="w-full max-w-md mx-auto object-contain"
                  />
                </div>
              </div>

              {/* Step 4 */}
              <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-6 border-2 border-red-200">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0 text-white">
                    <span className="text-xl">٤</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl mb-2">تأكيد الحذف النهائي</h3>
                    <p className="text-gray-700 leading-relaxed mb-3">
                      بعد إدخال كلمة المرور، اضغط على زر "حذف نهائي" لإتمام عملية الحذف.
                    </p>
                    <div className="bg-red-200/50 rounded-lg p-4 border border-red-300">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-red-700 flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-sm text-red-900">
                            بمجرد الضغط على "حذف نهائي"، سيتم حذف حسابك فوراً ولا يمكن التراجع عن هذا الإجراء.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* What Happens After */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200 mb-8">
            <div className="flex items-start gap-4">
              <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-xl text-green-900 mb-3">ماذا يحدث بعد الحذف؟</h2>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0 mt-2"></span>
                    <span>سيتم تسجيل خروجك تلقائياً من التطبيق</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0 mt-2"></span>
                    <span>سيتم حذف جميع بياناتك من خوادمنا بشكل فوري ونهائي</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0 mt-2"></span>
                    <span>لن تتمكن من تسجيل الدخول مرة أخرى بنفس البريد الإلكتروني (يمكنك إنشاء حساب جديد)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0 mt-2"></span>
                    <span>لن نحتفظ بأي معلومات شخصية عنك بعد الحذف</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mb-8">
            <h2 className="text-2xl mb-6 text-center">أسئلة شائعة</h2>
            
            <div className="space-y-4">
              <details className="bg-gray-50 rounded-lg border-2 border-gray-200 p-4 hover:bg-gray-100 transition-colors">
                <summary className="cursor-pointer font-medium text-gray-900 select-none">
                  هل يمكنني استرجاع حسابي بعد الحذف؟
                </summary>
                <p className="mt-3 text-gray-700 leading-relaxed pr-4">
                  لا، عملية الحذف نهائية ولا يمكن التراجع عنها. جميع بياناتك سيتم حذفها بشكل دائم من خوادمنا. إذا كنت تريد استخدام التطبي مرة أخرى، ستحتاج إلى إنشاء حساب جديد والبدء من الصفر.
                </p>
              </details>

              <details className="bg-gray-50 rounded-lg border-2 border-gray-200 p-4 hover:bg-gray-100 transition-colors">
                <summary className="cursor-pointer font-medium text-gray-900 select-none">
                  هل يمكنني حذف بياناتي فقط والاحتفاظ بالحساب؟
                </summary>
                <p className="mt-3 text-gray-700 leading-relaxed pr-4">
                  حالياً، عملية الحذف تشمل الحساب بالكامل وجميع البيانات المرتبطة به. إذا كنت تريد البدء من جديد، يمكنك ببساطة الاستمرار في استخدام التطبيق وستتراكم نقاط جديدة.
                </p>
              </details>

              <details className="bg-gray-50 rounded-lg border-2 border-gray-200 p-4 hover:bg-gray-100 transition-colors">
                <summary className="cursor-pointer font-medium text-gray-900 select-none">
                  ماذا لو نسيت كلمة المرور؟
                </summary>
                <p className="mt-3 text-gray-700 leading-relaxed pr-4">
                  لحذف حسابك، تحتاج إلى معرفة كلمة المرور الحالية. إذا نسيت كلمة المرور، يمكنك استخدام خيار "نسيت كلمة المرور" في صفحة تسجيل الدخول لإعادة تعيينها أولاً، ثم حذف الحساب.
                </p>
              </details>

              <details className="bg-gray-50 rounded-lg border-2 border-gray-200 p-4 hover:bg-gray-100 transition-colors">
                <summary className="cursor-pointer font-medium text-gray-900 select-none">
                  كم من الوقت تستغرق عملية الحذف؟
                </summary>
                <p className="mt-3 text-gray-700 leading-relaxed pr-4">
                  عملية الحذف فورية. بمجرد تأك��د الحذف بإدخال كلمة المرور الصحيحة، سيتم حذف حسابك وجميع بياناتك على الفور.
                </p>
              </details>

              <details className="bg-gray-50 rounded-lg border-2 border-gray-200 p-4 hover:bg-gray-100 transition-colors">
                <summary className="cursor-pointer font-medium text-gray-900 select-none">
                  هل سأتلقى تأكيداً بالبريد الإلكتروني؟
                </summary>
                <p className="mt-3 text-gray-700 leading-relaxed pr-4">
                  نظام Firebase Auth قد يرسل رسالة تأكيد بالبريد الإلكتروني بشأن حذف الحساب. ومع ذلك، الحذف يتم فوراً ولا يطلب تأكيداً إضافياً عبر البريد الإلكتروني.
                </p>
              </details>
            </div>
          </div>

          {/* Contact Support */}
          <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl p-6 text-white text-center">
            <h2 className="text-2xl mb-3">هل تحتاج مساعدة؟</h2>
            <p className="mb-4 text-blue-50">
              إذا واجهت أي مشاكل أثناء حذف حسابك أو كان لديك أي استفسارات، لا تتردد في التواصل معنا.
            </p>
            <div className="space-y-2">
              <div className="inline-block bg-white text-purple-600 px-6 py-3 rounded-lg shadow-lg">
                📧 support@tajegroup.store
              </div>
              <p className="text-sm text-blue-100 mt-2">
                <a href="https://tajegroup.store/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                  https://tajegroup.store/
                </a>
              </p>
            </div>
          </div>

          {/* Back Button */}
          <div className="mt-8 text-center">
            <button 
              onClick={onBack}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl active:scale-95 inline-flex items-center gap-2"
            >
              <ArrowRight className="w-5 h-5" />
              <span>العودة إلى التطبيق</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}