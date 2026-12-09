import AmbientCanvas from "@/components/ambient-canvas";
import InteractivePortrait from "@/components/interactive-portrait";
import PracticeEmblem from "@/components/practice-emblem";
import SiteInteractions from "@/components/site-interactions";

const contactLinks = [
  {
    label: "واتساب",
    detail: "ابدأ محادثة مباشرة",
    href: "https://wa.me/qr/IBEY53DSZIW7G1",
    primary: true,
  },
  {
    label: "تيليجرام",
    detail: "@AlaaAbdAlkhalek",
    href: "https://t.me/AlaaAbdAlkhalek",
  },
  {
    label: "فيسبوك",
    detail: "الصفحة الشخصية",
    href: "https://www.facebook.com/labdalkhalqkhlyl.2025",
  },
  {
    label: "إنستجرام",
    detail: "@alaa_abd_elkhalek74",
    href: "https://www.instagram.com/alaa_abd_elkhalek74/",
  },
  {
    label: "إكس",
    detail: "@AlaaAbd71607018",
    href: "https://x.com/AlaaAbd71607018",
  },
];

const practiceAreas = [
  {
    number: "01 / 04",
    label: "CRIMINAL LAW",
    title: "القضايا الجنائية",
    icon: "⚖",
    description: "الدفاع أمام المحاكم الجنائية، ومتابعة التحقيقات، وإعداد المذكرات والدفوع القانونية.",
  },
  {
    number: "02 / 04",
    label: "CIVIL LAW",
    title: "القضايا المدنية",
    icon: "▤",
    description: "المنازعات المدنية والعقود والتعويضات، من إعداد الدعوى حتى متابعة إجراءات التنفيذ.",
  },
  {
    number: "03 / 04",
    label: "PERSONAL STATUS",
    title: "الأحوال الشخصية",
    icon: "⌂",
    description: "قضايا الأسرة، بما يشمل الزواج والطلاق والنفقة والحضانة والرؤية، مع مراعاة خصوصية كل حالة.",
  },
  {
    number: "04 / 04",
    label: "STATE COUNCIL",
    title: "مجلس الدولة",
    icon: "⌑",
    description: "القضايا الإدارية والطعون أمام القضاء الإداري والمنازعات مع الجهات الحكومية.",
  },
];

const principles = [
  {
    number: "01",
    icon: "⌕",
    title: "دراسة متأنية",
    description: "فهم الوقائع ومراجعة المستندات قبل بناء الرأي القانوني أو اقتراح أي إجراء.",
  },
  {
    number: "02",
    icon: "◈",
    title: "وضوح وشفافية",
    description: "شرح الموقف والإجراءات والخيارات القانونية بلغة مباشرة بعيدة عن التعقيد.",
  },
  {
    number: "03",
    icon: "↗",
    title: "اهتمام بالمتابعة",
    description: "تنظيم الخطوات ومتابعة مستجدات الملف، مع الحرص على وضوح ما تم وما يلي.",
  },
];

const processSteps = [
  {
    index: "01",
    title: "الاستماع وفهم الوقائع",
    description: "تكوين صورة أولية عن الموضوع وتحديد النقاط التي تحتاج إلى توضيح.",
    arrow: "↙",
  },
  {
    index: "02",
    title: "مراجعة الأوراق والبحث",
    description: "قراءة المستندات ودراسة النصوص والمبادئ القانونية المرتبطة بالموضوع.",
    arrow: "↙",
  },
  {
    index: "03",
    title: "تحديد المسار والإجراءات",
    description: "توضيح الخيارات والخطوات الإجرائية المناسبة في ضوء ما يظهر من الملف.",
    arrow: "↙",
  },
  {
    index: "04",
    title: "المتابعة وتحديث الموقف",
    description: "متابعة ما يستجد في الملف وإبقاء الموكل على اطلاع بالإجراءات.",
    arrow: "✓",
  },
];

const faqItems = [
  {
    question: "كيف أبدأ في طلب التواصل؟",
    answer:
      "اختر مجال الموضوع من نموذج التواصل، واكتب ملخصًا عامًا غير حساس. سيجهّز الموقع رسالة يمكنك نسخها ثم فتح واتساب وإرسالها بنفسك.",
  },
  {
    question: "هل المعلومات الموجودة هنا تُعد استشارة قانونية؟",
    answer:
      "لا. محتوى الموقع تعريفي وعام، ولا يُعد رأيًا قانونيًا لحالة بعينها أو بديلًا عن مراجعة الوقائع والمستندات.",
  },
  {
    question: "هل أرفق المستندات داخل نموذج الموقع؟",
    answer:
      "لا يوجد رفع ملفات في النموذج. ابدأ بملخص عام فقط، ولا تشارك مستندات أو بيانات شخصية حساسة قبل الاتفاق على وسيلة مناسبة وآمنة.",
  },
  {
    question: "كيف أعرف أن الموضوع يندرج ضمن مجالات العمل؟",
    answer:
      "اختر أقرب مجال من المجالات الموضحة، ثم اذكر طبيعة الموضوع باختصار. تحديد الاختصاص والإجراء يتطلب مراجعة التفاصيل.",
  },
];

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">تجاوز إلى المحتوى</a>
      <div className="progress" aria-hidden="true"><span id="progress-bar" /></div>
      <AmbientCanvas />
      <div className="grain" aria-hidden="true" />

      <header className="site-header" id="site-header">
        <div className="container nav-shell">
          <a className="brand" href="#top" aria-label="علاء عبدالخالق خليل – الصفحة الرئيسية">
            <span className="brand__seal" aria-hidden="true">ع</span>
            <span className="brand__text">
              <strong>علاء عبدالخالق خليل</strong>
              <small>محامٍ وباحث قانوني</small>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="التنقل الرئيسي">
            <a href="#about">نبذة</a>
            <a href="#practice">مجالات العمل</a>
            <a href="#approach">منهج العمل</a>
            <a href="#faq">أسئلة شائعة</a>
            <a href="#contact">تواصل</a>
          </nav>

          <a className="nav-cta" href="#consultation">طلب تواصل <span aria-hidden="true">↗</span></a>
          <button
            className="menu-toggle"
            id="menu-toggle"
            type="button"
            aria-label="فتح قائمة التنقل"
            aria-expanded="false"
            aria-controls="mobile-nav"
          >
            <span /><span />
          </button>
        </div>

        <nav className="mobile-nav" id="mobile-nav" aria-label="قائمة التنقل للموبايل" hidden>
          <a href="#about">نبذة</a>
          <a href="#practice">مجالات العمل</a>
          <a href="#approach">منهج العمل</a>
          <a href="#faq">أسئلة شائعة</a>
          <a href="#contact">تواصل</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero section-shell" id="top">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow" data-reveal>
                <span className="eyebrow__dot" /> محامٍ وباحث قانوني <i /> كفر الدوار – البحيرة
              </p>
              <p className="hero-kicker" data-reveal>وضوح في الرؤية. عناية بالتفاصيل.</p>
              <h1 id="name" data-reveal>علاء عبدالخالق خليل</h1>
              <p className="hero-lead" data-reveal>
                أتعامل مع كل ملف باعتباره حالة مستقلة؛ تبدأ الخطوة بفهم الوقائع، ثم دراسة المستندات والبحث القانوني، مع توضيح المسار والإجراءات بلغة مفهومة.
              </p>
              <div className="hero-actions" data-reveal>
                <a className="button button--gold" href="#consultation">ابدأ طلب تواصل <span aria-hidden="true">↗</span></a>
                <a className="button button--quiet" href="#practice">استكشف مجالات العمل</a>
              </div>
              <div className="hero-points" data-reveal>
                <span><b>01</b> دراسة متأنية</span>
                <span><b>02</b> وضوح في التواصل</span>
                <span><b>03</b> متابعة للإجراءات</span>
              </div>
            </div>

            <div className="hero-visual" data-reveal="scale">
              <div className="hero-visual__halo" aria-hidden="true" />
              <InteractivePortrait src="/images/portrait.jpg" alt="الأستاذ علاء عبدالخالق خليل" />
              <div className="visual-stamp" aria-hidden="true"><span>ع</span><small>LEGAL<br />PRACTICE</small></div>
              <span className="visual-index" aria-hidden="true">01 <i /> 04</span>
            </div>
          </div>
          <a className="scroll-cue" href="#about" aria-label="اكتشف المزيد"><span>اكتشف المزيد</span><i /></a>
        </section>

        <section className="about section-pad" id="about">
          <div className="container">
            <div className="section-heading section-heading--split">
              <div>
                <p className="eyebrow" data-reveal><span className="eyebrow__dot" /> نبذة مهنية</p>
                <h2 data-reveal>القضية ليست أوراقًا فقط؛<br /><em>بل تفاصيل تستحق الفهم.</em></h2>
              </div>
              <p className="section-intro" data-reveal>
                علاء عبدالخالق خليل، محامٍ وباحث قانوني من كفر الدوار بمحافظة البحيرة. يرتكز أسلوب العمل على قراءة الوقائع، ودراسة أوراق الدعوى، والبحث في النصوص والمبادئ القانونية ذات الصلة قبل تحديد الخطوات المناسبة.
              </p>
            </div>

            <div className="principles-grid">
              {principles.map((item) => (
                <article className="principle-card" data-reveal data-tilt key={item.number}>
                  <span className="principle-number">{item.number}</span>
                  <div className="principle-icon" aria-hidden="true">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="practice section-pad" id="practice">
          <div className="container">
            <div className="practice-heading-layout">
              <div className="section-heading section-heading--center">
                <p className="eyebrow" data-reveal><span className="eyebrow__dot" /> مجالات العمل</p>
                <h2 data-reveal>دعم قانوني عبر <em>أربعة مجالات رئيسية</em></h2>
                <p data-reveal>اختر المجال الأقرب إلى موضوعك، وتعرّف على نطاق العمل بصورة عامة.</p>
              </div>
              <PracticeEmblem />
            </div>

            <div className="practice-grid">
              {practiceAreas.map((area, index) => (
                <article className={`practice-card${index === 0 ? " practice-card--featured" : ""}`} data-reveal data-tilt key={area.number}>
                  <div className="practice-card__top">
                    <span className="practice-card__number">{area.number}</span>
                    <span className="line-icon" aria-hidden="true">{area.icon}</span>
                  </div>
                  <div>
                    <p className="card-label">{area.label}</p>
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                  </div>
                  <a href="#consultation" data-service={area.title} className="text-link">ناقش موضوعك <span aria-hidden="true">↗</span></a>
                </article>
              ))}
            </div>
            <p className="practice-note" data-reveal>تحديد انطباق أي إجراء قانوني على حالة بعينها يتطلب مراجعة تفاصيلها ومستنداتها.</p>
          </div>
        </section>

        <section className="approach section-pad" id="approach">
          <div className="container approach-layout">
            <div className="approach-heading">
              <p className="eyebrow" data-reveal><span className="eyebrow__dot" /> منهج العمل</p>
              <h2 data-reveal>خطوات واضحة،<br /><em>من البداية.</em></h2>
              <p data-reveal>العمل القانوني المنظم يبدأ بتحديد الصورة كاملة، ثم ترتيب الخطوات وفق طبيعة الموضوع والمستندات المتاحة.</p>
              <a className="button button--outline" href="#consultation">ابدأ بالتواصل <span aria-hidden="true">↗</span></a>
            </div>

            <ol className="process-list">
              {processSteps.map((step) => (
                <li data-reveal key={step.index}>
                  <span className="process-index">{step.index}</span>
                  <div><h3>{step.title}</h3><p>{step.description}</p></div>
                  <span className="process-arrow" aria-hidden="true">{step.arrow}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="prepare section-pad">
          <div className="container prepare-panel">
            <div className="prepare-copy" data-reveal>
              <p className="eyebrow"><span className="eyebrow__dot" /> قبل التواصل</p>
              <h2>ثلاثة أشياء تساعد على <em>بداية أوضح.</em></h2>
              <p>لا تحتاج إلى كتابة تفاصيل القضية كاملة في أول رسالة. يكفي تجهيز صورة عامة تساعد على فهم موضوع التواصل.</p>
            </div>
            <div className="prepare-items">
              <div className="prepare-item" data-reveal><span>01</span><p>ملخص مختصر للموضوع وأهم ما حدث.</p></div>
              <div className="prepare-item" data-reveal><span>02</span><p>ترتيب التواريخ والمواعيد المهمة إن وجدت.</p></div>
              <div className="prepare-item" data-reveal><span>03</span><p>حصر المستندات ذات الصلة للاطلاع عليها عند الاتفاق على وسيلة مناسبة.</p></div>
            </div>
            <p className="privacy-reminder" data-reveal><span aria-hidden="true">ⓘ</span> حفاظًا على الخصوصية، لا تكتب بيانات شديدة الحساسية أو ترسل مستندات سرية داخل نموذج الموقع.</p>
          </div>
        </section>

        <section className="faq section-pad" id="faq">
          <div className="container faq-layout">
            <div className="faq-heading">
              <p className="eyebrow" data-reveal><span className="eyebrow__dot" /> أسئلة شائعة</p>
              <h2 data-reveal>قبل أن تبدأ،<br /><em>قد يفيدك الآتي.</em></h2>
              <p data-reveal>إجابات أولية تساعدك على معرفة الخطوة التالية. أما الرأي القانوني فيتوقف على تفاصيل كل حالة.</p>
            </div>
            <div className="faq-list">
              {faqItems.map((item, index) => (
                <details className="faq-item" data-reveal key={item.question} open={index === 0}>
                  <summary>{item.question}<span aria-hidden="true" /></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="container">
            <div className="contact-intro" data-reveal>
              <p className="eyebrow eyebrow--center"><span className="eyebrow__dot" /> تواصل مهني</p>
              <h2>ابدأ بمحادثة <em>واضحة.</em></h2>
              <p>اختر الوسيلة المناسبة، وابدأ بملخص عام عن موضوعك دون مشاركة تفاصيل سرية.</p>
            </div>

            <div className="contact-layout" id="consultation">
              <div className="contact-details" data-reveal="right">
                <div className="contact-location">
                  <span className="location-mark" aria-hidden="true">⌖</span>
                  <div><small>النطاق الجغرافي</small><strong>كفر الدوار – محافظة البحيرة</strong></div>
                </div>
                <div className="contact-direct">
                  <span className="contact-direct__label">وسائل التواصل المباشر</span>
                  {contactLinks.map((link) => (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`direct-link${link.primary ? " direct-link--primary" : ""}`}
                      key={link.label}
                    >
                      <span><b>{link.label}</b><small dir={link.detail.startsWith("@") ? "ltr" : undefined}>{link.detail}</small></span>
                      <i aria-hidden="true">↗</i>
                    </a>
                  ))}
                </div>
              </div>

              <div className="request-card" data-reveal="left">
                <div className="request-card__head">
                  <span>REQUEST A CONSULTATION</span>
                  <b>جهّز رسالة التواصل</b>
                  <p>املأ البيانات الأساسية، وسننشئ لك نصًا جاهزًا للنسخ والإرسال.</p>
                </div>
                <form id="consultation-form" className="request-form">
                  <div className="form-field">
                    <label htmlFor="visitor-name">الاسم</label>
                    <input id="visitor-name" name="name" type="text" autoComplete="name" placeholder="اكتب اسمك" maxLength={70} required />
                  </div>
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="case-type">مجال الموضوع</label>
                      <select id="case-type" name="service" required defaultValue="">
                        <option value="" disabled>اختر المجال</option>
                        <option>القضايا الجنائية</option>
                        <option>القضايا المدنية</option>
                        <option>الأحوال الشخصية</option>
                        <option>مجلس الدولة</option>
                        <option>استفسار عام</option>
                      </select>
                    </div>
                    <div className="form-field">
                      <label htmlFor="contact-time">الوقت المفضل للتواصل</label>
                      <select id="contact-time" name="time" defaultValue="لا يوجد وقت محدد">
                        <option>لا يوجد وقت محدد</option>
                        <option>صباحًا</option>
                        <option>بعد الظهر</option>
                        <option>مساءً</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-field">
                    <label htmlFor="case-summary">ملخص عام <span>اختياري</span></label>
                    <textarea id="case-summary" name="summary" rows={4} maxLength={500} placeholder="اكتب وصفًا عامًا فقط، دون أسماء أطراف أو أرقام قضايا أو بيانات سرية." />
                    <small className="field-note">حتى 500 حرف. لا ترفق معلومات سرية أو مستندات في هذه الخطوة.</small>
                    <small className="field-note field-note--counter" id="summary-counter" aria-live="polite">0 / 500</small>
                  </div>
                  <button className="button button--gold request-submit" type="submit">إنشاء رسالة التواصل <span aria-hidden="true">↗</span></button>
                </form>

                <div className="message-result" id="message-result" hidden aria-live="polite">
                  <div className="result-heading"><strong>رسالتك جاهزة</strong><span>الخطوة الأخيرة</span></div>
                  <textarea id="generated-message" rows={7} readOnly aria-label="رسالة التواصل الجاهزة" />
                  <div className="result-actions">
                    <button className="button button--gold" id="copy-message" type="button">نسخ الرسالة <span aria-hidden="true">⧉</span></button>
                    <a className="button button--outline" href="https://wa.me/qr/IBEY53DSZIW7G1" target="_blank" rel="noopener noreferrer">فتح واتساب <span aria-hidden="true">↗</span></a>
                  </div>
                  <p className="result-note" id="copy-status">انسخ الرسالة أولًا، ثم افتح واتساب والصقها في المحادثة.</p>
                  <button className="edit-request" id="edit-request" type="button">تعديل البيانات</button>
                </div>
                <p className="form-privacy"><span aria-hidden="true">⌑</span> لا تُرسل بيانات النموذج إلى خادم؛ يتم إنشاء نص الرسالة داخل متصفحك فقط.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <a className="brand brand--footer" href="#top">
            <span className="brand__seal" aria-hidden="true">ع</span>
            <span className="brand__text"><strong>علاء عبدالخالق خليل</strong><small>محامٍ وباحث قانوني</small></span>
          </a>
          <p>المحتوى المنشور هنا لأغراض التعريف العامة، ولا يمثل استشارة قانونية أو ضمانًا لنتيجة أي نزاع.</p>
          <a href="#top" className="back-top">العودة للأعلى ↑</a>
        </div>
        <div className="container footer-bottom">
          <span>© <span id="year">2026</span> علاء عبدالخالق خليل – جميع الحقوق محفوظة</span>
          <span>تصميم وبرمجة: <a href="https://github.com/AtefFawz" target="_blank" rel="noopener noreferrer">عاطف فوزي</a></span>
        </div>
      </footer>

      <a className="floating-contact" href="#consultation" aria-label="الانتقال إلى نموذج طلب الاستشارة"><span aria-hidden="true">↗</span> اطلب استشارة</a>
      <div className="toast" id="toast" role="status" aria-live="polite" />
      <SiteInteractions />
    </>
  );
}
