import { ArrowLeft, Shield, Mail, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';

interface PrivacyPolicyProps {
  onBack: () => void;
}

export function PrivacyPolicy({ onBack }: PrivacyPolicyProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6" dir="rtl">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-xl shadow-md p-6 border">
          <div className="flex items-center gap-3 mb-6">
            <Button onClick={onBack} variant="ghost" size="sm" className="gap-1 px-2">
              رجوع
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <h1 className="text-2xl">سياسة الخصوصية</h1>
          </div>

          <div className="space-y-6 text-gray-700">
            <section>
              <h2 className="text-xl mb-3">مقدمة</h2>
              <p className="leading-relaxed">
                نحن في تطبيق "تعلم الإنجليزية" نلتزم التزاماً تاماً بحماية خصوصيتك وبياناتك الشخصية. توضح هذه السياسة بشكل مفصل كيفية جمع واستخدام وحماية ومشاركة معلوماتك عند استخدام تطبيقنا. باستخدامك للتطبيق، فإنك توافق على الممارسات الموضحة في هذه السياسة.
              </p>
            </section>

            <section className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
              <div className="flex items-start gap-3">
                <Shield className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-xl mb-2">التزامنا بالخصوصية</h2>
                  <p className="leading-relaxed text-sm">
                    نحن نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية. لا نبيع أو نشارك معلوماتك مع أطراف ثالثة لأغراض تجارية أو تسويقية.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl mb-3">1. المعلومات التي نجمعها</h2>
              
              <h3 className="font-bold mb-2 mr-4">أ. المعلومات التي تقدمها لنا مباشرة:</h3>
              <ul className="list-disc list-inside space-y-2 mr-8 mb-4">
                <li><strong>معلومات الحساب:</strong> البريد الإلكتروني وكلمة المرور (مشفرة) للمصادقة وتسجيل الدخول</li>
                <li><strong>اسم المستخدم:</strong> الاسم الذي تختاره لحسابك (اختياري)</li>
                <li><strong>الصورة الشخصية:</strong> إذا اخترت إضافة صورة لملفك الشخصي (اختياري)</li>
              </ul>

              <h3 className="font-bold mb-2 mr-4">ب. المعلومات التي نجمعها تلقائياً:</h3>
              <ul className="list-disc list-inside space-y-2 mr-8 mb-4">
                <li><strong>بيانات التقدم:</strong> نقاطك في كل لعبة، مستواك، وإنجازاتك</li>
                <li><strong>بيانات الاستخدام:</strong> تاريخ ووقت الوصول، الألعاب التي تلعبها، ومدة الاستخدام</li>
                <li><strong>معلومات الجهاز:</strong> نوع الجهاز، نظام التشغيل، ومعلومات أساسية عن المتصفح (لا نجمع IMEI أو معلومات تحديد الهوية الفريدة للجهاز)</li>
              </ul>

              <h3 className="font-bold mb-2 mr-4">ج. معلومات لا نجمعها:</h3>
              <ul className="list-disc list-inside space-y-2 mr-8">
                <li>لا نجمع معلومات حساسة مثل: الموقع الجغرافي الدقيق، جهات الاتصال، الصور من جهازك، أو أي بيانات شخصية حساسة أخرى</li>
                <li>لا نجمع بيانات الدفع (التطبيق مجاني تماماً)</li>
                <li>لا نستخدم الكاميرا، الميكروفون، أو الوصول إلى ملفاتك</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl mb-3">2. كيف نستخدم معلوماتك</h2>
              <p className="mb-3 leading-relaxed">نستخدم المعلومات المجمعة للأغراض التالية فقط:</p>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li><strong>توفير الخدمة:</strong> لتمكين تسجيل الدخول والمصادقة الآمنة</li>
                <li><strong>حفظ التقدم:</strong> لحفظ نقاطك وتقدمك في جميع الألعاب التعليمية</li>
                <li><strong>المزامنة:</strong> لمزامنة بياناتك عبر الأجهزة المختلفة (هاتف، جهاز لوحي، كمبيوتر)</li>
                <li><strong>تحسين التطبيق:</strong> لفهم كيفية استخدام المستخدمين للتطبيق وتحسين التجربة</li>
                <li><strong>الدعم الفني:</strong> لمساعدتك في حل أي مشاكل تقنية قد تواجهها</li>
                <li><strong>الأمان:</strong> لحماية حسابك ومنع الاستخدام غير المصرح به</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl mb-3">3. مشاركة البيانات مع أطراف ثالثة</h2>
              
              <h3 className="font-bold mb-2 mr-4">الخدمات التي نستخدمها:</h3>
              <div className="bg-gray-50 p-4 rounded-lg border mr-4 mb-3">
                <p className="mb-2"><strong>Google Firebase:</strong></p>
                <ul className="list-disc list-inside space-y-1 mr-4 text-sm">
                  <li><strong>Firebase Authentication:</strong> لإدارة تسجيل الدخول والمصادقة بشكل آمن</li>
                  <li><strong>Cloud Firestore:</strong> لتخزين بياناتك (النقاط، التقدم) بشكل آمن ومشفر</li>
                  <li>Firebase تابعة لشركة Google وتلتزم بمعايير الأمان والخصوصية العالمية</li>
                  <li>يمكنك الاطلاع على سياسة خصوصية Google Firebase: <span className="text-blue-600">https://firebase.google.com/support/privacy</span></li>
                </ul>
              </div>

              <p className="leading-relaxed mb-2 mr-4"><strong>نحن لا نشارك بياناتك مع:</strong></p>
              <ul className="list-disc list-inside space-y-2 mr-8">
                <li>شركات الإعلانات أو التسويق</li>
                <li>وسطاء البيانات أو شركات تحليل البيانات الخارجية</li>
                <li>أي أطراف ثالثة أخرى لأغراض تجارية</li>
              </ul>

              <p className="leading-relaxed mt-3 mr-4 text-sm text-gray-600">
                <strong>ملاحظة:</strong> قد نضطر لمشاركة معلومات محدودة إذا كان ذلك مطلوباً قانونياً (مثل أمر قضائي أو طلب حكومي رسمي).
              </p>
            </section>

            <section>
              <h2 className="text-xl mb-3">4. حماية وأمان بياناتك</h2>
              <p className="leading-relaxed mb-3">
                نتخذ إجراءات أمنية صارمة لحماية بياناتك:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li><strong>التشفير:</strong> جميع البيانات المخزنة والمنقولة محمية بتشفير قوي (SSL/TLS)</li>
                <li><strong>كلمات المرور:</strong> يتم تشفير كلمات المرور باستخدام خوارزميات أمان متقدمة ولا يمكن لأي شخص (حتى نحن) الوصول إليها</li>
                <li><strong>المصادقة الآمنة:</strong> نستخدم Firebase Authentication الذي يوفر أعلى معايير الأمان</li>
                <li><strong>إعادة المصادقة:</strong> للعمليات الحساسة (مثل حذف الحساب)، نطلب منك إعادة إدخال كلمة المرور</li>
                <li><strong>الوصول المحدود:</strong> فقط الموظفون المصرح لهم يمكنهم الوصول إلى أنظمتنا</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl mb-3">5. حقوقك في بياناتك</h2>
              <p className="leading-relaxed mb-3">لديك الحقوق التالية فيما يتعلقببياناتك الشخصية:</p>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li><strong>الوصول:</strong> يمكنك عرض جميع بياناتك المحفوظة في أي وقت من خلال التطبيق</li>
                <li><strong>التعديل:</strong> يمكنك تعديل معلومات حسابك (الاسم، الصورة الشخصية) من صفحة الملف الشخصي</li>
                <li><strong>الحذف:</strong> يمكنك حذف حسابك وجميع بياناتك بشكل نهائي في أي وقت من خلال زر "حذف الحساب"</li>
                <li><strong>تصدير البيانات:</strong> يمكنك طلب نسخة من بياناتك بالتواصل معنا</li>
                <li><strong>الاعتراض:</strong> يمكنك الاعتراض على معالجة بياناتك لأغراض معينة</li>
                <li><strong>إلغاء الموافقة:</strong> يمكنك سحب موافقتك في أي وقت بحذف حسابك</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl mb-3">6. الاحتفاظ بالبيانات ومدة التخزين</h2>
              <p className="leading-relaxed mb-3">
                نحتفظ ببياناتك فقط طالما كان حسابك نشطاً ولتحقيق الأغراض المذكورة في هذه السياسة:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>أثناء وجود حسابك: نحتفظ بجميع بياناتك لتوفير الخدمة</li>
                <li>بعد حذف الحساب: يتم حذف جميع بياناتك فوراً ونهائياً من قواعد البيانات النشطة</li>
                <li>النسخ الاحتياطية: قد تبقى بياناتك في النسخ الاحتياطية الأمنية لمدة أقصاها 30 يوماً قبل الحذف النهائي</li>
                <li>السجلات الأمنية: قد نحتفظ بسجلات أساسية مجهولة الهوية لأغراض الأمان لمدة 90 يوماً</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl mb-3">7. ملفات تعريف الارتباط (Cookies)</h2>
              <p className="leading-relaxed">
                نستخدم ملفات تعريف الارتباط الأساسية والضرورية فقط للحفاظ على جلسة تسجيل الدخول وتوفير الخدمة. لا نستخدم ملفات تعريف ارتباط للتتبع الإعلاني أو التسويقي أو تحليل السلوك لأغراض تجارية.
              </p>
            </section>

            <section className="bg-yellow-50 p-4 rounded-lg border-2 border-yellow-200">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-xl mb-2">8. سياسة خصوصية الأطفال</h2>
                  <p className="leading-relaxed mb-3">
                    تطبيقنا تعليمي ومناسب لجميع الأعمار، بما في ذلك الأطفال. نحن ملتزمون بحماية خصوصية الأطفال:
                  </p>
                  <ul className="list-disc list-inside space-y-2 mr-4 text-sm">
                    <li><strong>للأطفال دون 13 عاماً:</strong> يجب على ولي الأمر أو الوصي القانوني إنشاء الحساب ومراقبة استخدام التطبيق والموافقة على جمع البيانات</li>
                    <li><strong>للأطفال بين 13-18 عاماً:</strong> نوصي بمراقبة ولي الأمر</li>
                    <li><strong>عدم جمع معلومات حساسة:</strong> لا نجمع معلومات حساسة من الأطفال (الموقع، الصور، جهات الاتصال)</li>
                    <li><strong>المحتوى الآمن:</strong> جميع المحتوى تعليمي ومناسب للأطفال</li>
                    <li><strong>لا إعلانات:</strong> التطبيق خالٍ تماماً من الإعلانات</li>
                    <li><strong>حذف بيانات الأطفال:</strong> يمكن لولي الأمر حذف حساب الطفل وجميع بياناته في أي وقت</li>
                  </ul>
                  <p className="mt-3 text-sm leading-relaxed">
                    نحن ملتزمون بقانون حماية خصوصية الأطفال على الإنترنت (COPPA) واللوائح المشابهة. إذا اكتشفنا أننا جمعنا معلومات من طفل دون 13 عاماً بدون موافقة ولي الأمر، سنحذف تلك المعلومات فوراً.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl mb-3">9. الأذونات المطلوبة</h2>
              <p className="leading-relaxed mb-3">
                تطبيقنا يطلب الحد الأدنى من الأذونات الضرورية فقط:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li><strong>الإنترنت:</strong> للاتصال بخوادم Firebase ومزامنة بياناتك</li>
                <li><strong>التخزين المحلي:</strong> لحفظ جلسة تسجيل الدخول</li>
              </ul>
              <p className="mt-3 text-sm text-gray-600">
                <strong>ملاحظة:</strong> لا نطلب أذونات للموقع، الكاميرا، الميكروفون، جهات الاتصال، أو أي أذونات حساسة أخرى.
              </p>
            </section>

            <section>
              <h2 className="text-xl mb-3">10. نقل البيانات دولياً</h2>
              <p className="leading-relaxed">
                بياناتك قد يتم تخزينها ومعالجتها في خوادم Firebase التابعة لـ Google والموجودة في مراكز بيانات مختلفة حول العالم. جميع عمليات النقل تتم وفقاً لمعايير الأمان والخصوصية الدولية وتحت حماية تشفير SSL/TLS.
              </p>
            </section>

            <section>
              <h2 className="text-xl mb-3">11. التعديلات على سياسة الخصوصية</h2>
              <p className="leading-relaxed">
                قد نقوم بتحديث سياسة الخصوصية من وقت لآخر لتعكس التغييرات في ممارساتنا أو لأسباب تشغيلية أو قانونية أو تنظيمية. سنقوم بإعلامك بأي تغييرات جوهرية عبر:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-4 mt-2">
                <li>إشعار داخل التطبيق</li>
                <li>تحديث تاريخ "آخر تحديث" أسفل هذه الصفحة</li>
                <li>إرسال بريد إلكتروني (للتغييرات الجوهرية فقط)</li>
              </ul>
              <p className="mt-3 leading-relaxed">
                استمرارك في استخدام التطبيق بعد التغييرات يعني موافقتك على السياسة المحدثة.
              </p>
            </section>

            <section>
              <h2 className="text-xl mb-3">12. حقوقك القانونية حسب موقعك</h2>
              <p className="leading-relaxed mb-3">
                بناءً على موقعك الجغرافي، قد يكون لديك حقوق إضافية:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-4 text-sm">
                <li><strong>الاتحاد الأوروبي (GDPR):</strong> الحق في الوصول، التصحيح، الحذف، نقل البيانات، والاعتراض على المعالجة</li>
                <li><strong>كاليفورنيا (CCPA):</strong> الحق في معرفة البيانات المجمعة، حذفها، وعدم بيعها (نحن لا نبيع البيانات)</li>
                <li><strong>المملكة المتحدة:</strong> حقوق مشابهة للـ GDPR</li>
                <li><strong>دول أخرى:</strong> قد تطبق قوانين حماية بيانات محلية أخرى</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl mb-3">13. الأمان والاختراقات</h2>
              <p className="leading-relaxed">
                على الرغم من اتخاذنا جميع الإجراءات الأمنية الممكنة، لا يكن ضمان أمان 100% على الإنترنت. في حالة حدوث اختراق أمني يؤثر على بياناتك، سنقوم بإعلامك فوراً عبر البريد الإلكتروني وداخل التطبيق، وسنتخذ جميع الإجراءات اللازمة للحد من الضرر.
              </p>
            </section>

            <section className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
              <div className="flex items-start gap-3">
                <Mail className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-xl mb-2">14. تواصل معنا</h2>
                  <p className="leading-relaxed mb-3">
                    إذا كان لديك أي استفسارات أو مخاوف حول سياسة الخصوصية أو بياناتك الشخصية، أو تريد ممارسة أي من حقوقك، يرجى التواصل معنا:
                  </p>
                  <div className="space-y-2 text-sm">
                    <p><strong>البريد الإلكتروني:</strong> <span className="text-blue-600">privacy@tajegroup.store</span></p>
                    <p><strong>البريد الإلكتروني للدعم:</strong> <span className="text-blue-600">support@tajegroup.store</span></p>
                    <p><strong>الموقع الإلكتروني:</strong> <a href="https://tajegroup.store/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://tajegroup.store/</a></p>
                    <p className="text-gray-600 mt-3">
                      سنرد على استفساراتك خلال 48 ساعة (يومي عمل). لطلبات حذف البيانات أو ممارسة الحقوق القانونية، سنرد خلال 30 يوماً كحد أقصى.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl mb-3">15. الموافقة</h2>
              <p className="leading-relaxed">
                باستخدامك لهذا التطبيق، فإنك تقر بأنك قرأت وفهمت ووافقت على سياسة الخصوصية هذه. إذا كنت لا توافق على أي جزء من هذه السياسة، يرجى عدم استخدام التطبيق.
              </p>
            </section>

            <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-lg border-2 border-purple-200 mt-8">
              <h2 className="text-xl mb-3 text-center">ملخص سريع</h2>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>نجمع فقط البيانات الضرورية للخدمة</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>لا نبيع أو نشارك بياناتك لأغراض تجارية</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>جميع البيانات محمية بتشفير قوي</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>يمكنك حذف حسابك وبياناتك في أي وقت</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>آمن للأطفال (بموافقة ولي الأمر)</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span>بدون إعلانات أو تتبع تجاري</span>
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-500 text-center mt-8">
              <strong>آخر تحديث:</strong> {new Date().toLocaleDateString('ar-SA')}
            </p>
            <p className="text-xs text-gray-400 text-center mt-2">
              الإصدار 1.0 - نوفمبر 2025
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}