import './index.css'
import './App.css'

const app = document.querySelector('#root')

app.innerHTML = `
  <div class="app">
    <header class="navbar">
      <button class="brand" data-scroll="home" aria-label="Go to home">
        <span class="brand-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4v6c0 5-3.4 8-8 8s-8-3-8-8V7l8-4zm0 4.1l-4 2v3.8c0 2.7 1.7 4.5 4 5.1 2.3-.6 4-2.4 4-5.1V9.1l-4-2z"/></svg></span>
        <span>CareerAI</span>
      </button>
      <nav class="nav-links" aria-label="Main navigation">
        <button class="active" data-scroll="home">Home</button>
        <button data-scroll="about">About</button>
        <button data-scroll="how-it-works">How it works</button>
        <button data-scroll="builder">CV Builder</button>
        <button data-scroll="contact">Contact Us</button>
      </nav>
      <div class="nav-actions">
        <button class="login-button" data-login>Log in</button>
        <button class="primary-button small" data-scroll="builder">Get started</button>
        <button class="language-button" id="language-toggle" type="button" aria-label="Switch language">العربية</button>
        <button class="menu-button" aria-label="Toggle navigation"><span></span><span></span><span></span></button>
      </div>
    </header>

    <main>
      <section class="hero" id="home">
        <div class="hero-glow hero-glow-one"></div><div class="hero-glow hero-glow-two"></div>
        <div class="hero-copy">
          <div class="announcement"><span>NEW</span> AI-powered career tools are here</div>
          <h1>Build a CV that gets <em>you hired.</em></h1>
          <p>Create a CV tailored to the job you want, in minutes, with an AI assistant that reads the posting and writes from your real experience.</p>
          <div class="hero-buttons">
            <button class="primary-button" data-scroll="builder">Create my CV <span>→</span></button>
            <button class="text-button" data-scroll="how-it-works">See how it works <span>▷</span></button>
          </div>
          <p class="hero-note">Free to use. Every CV is written by an AI agent from the details you enter, so nothing in it is made up.</p>
        </div>
        <div class="hero-visual" aria-label="AI resume preview">
          <div class="orb orb-one"></div><div class="orb orb-two"></div>
          <div class="resume-window">
            <div class="window-bar"><span></span><span></span><span></span><b>CV Preview</b></div>
            <div class="resume-body">
              <div class="resume-person">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=180&q=85" alt="Professional portrait">
                <div><h3>Alex Morgan</h3><p>Senior Product Designer</p></div>
              </div>
              <div class="resume-section"><h4>Profile</h4><i></i><i></i><i class="short"></i></div>
              <div class="resume-section"><h4>Experience</h4><div class="experience-line"><b></b><span><i></i><i></i></span></div><div class="experience-line"><b></b><span><i></i><i></i></span></div></div>
            </div>
          </div>
        </div>
      </section>

      <section class="logo-strip" aria-label="Featured platforms">
        <p>Designed to work with the world&apos;s leading platforms</p>
        <div><b><span class="linkedin">in</span> LinkedIn</b><b><span class="indeed">indeed</span></b><b><span class="google-g">G</span> Google Jobs</b><b><span class="glassdoor">G</span> Glassdoor</b></div>
      </section>

      <section class="about-section" id="about">
        <div class="about-image"><img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=85" alt="People working together at a table"></div>
        <div class="about-copy">
          <p class="section-label">ABOUT CAREERAI</p><h2>Turn your experience into a career story that stands out.</h2>
          <p>CareerAI combines structured career expertise with advanced AI to help you present your skills with clarity and confidence.</p>
          <div class="feature-list">
            <div><span>01</span><p><b>Built for real hiring systems</b><small>Optimized for humans and ATS software.</small></p></div>
            <div><span>02</span><p><b>Tailored to every opportunity</b><small>Your CV adapts to each role and job description.</small></p></div>
            <div><span>03</span><p><b>Private by design</b><small>Your career data stays under your control.</small></p></div>
          </div>
        </div>
      </section>

      <section class="how-section" id="how-it-works">
        <div class="section-heading"><p class="section-label">HOW IT WORKS</p><h2>From profile to application in three simple steps.</h2></div>
        <div class="steps">
          <article><div class="step-icon">01</div><h3>Share your experience</h3><p>Add your background, skills, and achievements in a guided workspace.</p></article>
          <article><div class="step-icon">02</div><h3>Choose your target role</h3><p>Paste a job description and let AI align your CV with its priorities.</p></article>
          <article><div class="step-icon">03</div><h3>Refine and apply</h3><p>Review a polished CV, customize it, and export it when ready.</p></article>
        </div>
      </section>

      <section class="builder-section" id="builder">
        <div class="builder-heading"><div><p class="section-label">AI CV BUILDER</p><h2>Create your professional CV</h2></div><span class="live-pill"><i></i> AI assistant ready</span></div>
        <form class="builder" id="cv-form">
          <div class="builder-form">
            <section class="form-card">
              <h3><span>1</span> Personal information</h3>
              <div class="field-grid">
                <label>Full name<input name="name" placeholder="Alex Morgan"></label>
                <label>Professional title<input name="title" value="Product Designer"></label>
                <label>Country<select name="country"><option>United States</option><option>United Kingdom</option><option>United Arab Emirates</option><option>Canada</option><option>Egypt</option></select></label>
                <label>Experience<input name="experience" placeholder="e.g. 5 years"></label>
              </div>
              <label>Skills<textarea name="skills" placeholder="Product design, Figma, Research, Strategy"></textarea></label>
              <label>Top achievements<textarea name="achievements" placeholder="Increased conversion by 24% through..."></textarea></label>
            </section>
            <section class="form-card">
              <h3><span>2</span> Target job</h3>
              <div class="field-grid">
                <label>Job title<input name="jobTitle" placeholder="Senior Product Designer"></label>
                <label>Company<input name="company" placeholder="Company name"></label>
              </div>
              <label>Job description<textarea name="description" placeholder="Paste the role requirements here..."></textarea></label>
              <button class="secondary-button" type="button" id="search-jobs">Find matching jobs <span>→</span></button>
            </section>
            <p class="form-error" hidden></p>
            <button class="primary-button generate" type="submit">Generate my CV <span>→</span></button>
            <div class="agent-trace" id="agent-trace" hidden>
              <p class="agent-trace-title">What the AI did</p>
              <ol id="agent-steps"></ol>
            </div>
          </div>
          <aside class="cv-preview">
            <div class="preview-bar"><b>Resume preview</b><button type="button" id="print-cv">Download PDF</button></div>
            <article class="resume-paper" id="resume-paper">
              <div class="empty-resume"><div>CV</div><h3>Your CV preview will appear here</h3><p>Complete your details and generate your professional resume.</p></div>
            </article>
          </aside>
        </form>
        <section class="job-results" id="job-results" hidden>
          <div class="job-results-heading"><div><p class="section-label">MATCHING OPPORTUNITIES</p><h3>Jobs found for you</h3></div><span id="job-count"></span></div>
          <div class="job-list" id="job-list"></div>
        </section>
      </section>

      <section class="contact-section" id="contact">
        <div><p class="section-label">CONTACT US</p><h2>Have a question?<br>We&apos;re here to help.</h2></div>
        <form id="contact-form"><div class="contact-grid"><label>Name<input name="name" placeholder="Your name"></label><label>Email<input type="email" name="email" placeholder="you@example.com"></label></div><label>Message<textarea name="message" placeholder="How can we help?"></textarea></label><button class="primary-button" type="submit">Send message <span>→</span></button></form>
      </section>
    </main>

    <footer>
      <button class="brand footer-brand" data-scroll="home"><span class="brand-icon">AI</span><span>CareerAI</span></button>
      <p>Build your next opportunity.</p>
      <div><button data-scroll="about">About</button><button data-scroll="contact">Contact</button><button>Privacy</button></div>
    </footer>
  </div>
  `

  const translations = {
    'Log in': 'تسجيل الدخول',
    'Get started': 'ابدأ الآن',
    'Home': 'الرئيسية',
    'How it works': 'كيف يعمل',
    'CV Builder': 'باني السيرة الذاتية',
    'Contact Us': 'اتصل بنا',
    'AI-powered career tools are here': 'أدوات مهنية مدعومة بالذكاء الاصطناعي',
    'NEW': 'جديد',
    'Build a CV that gets': 'أنشئ سيرة ذاتية تحصل',
    'you hired.': 'لك على وظيفة.',
    'Create a CV tailored to the job you want, in minutes, with an AI assistant that reads the posting and writes from your real experience.': 'أنشئ سيرة ذاتية مخصصة للوظيفة اللي عايزها في دقائق، بمساعد ذكي بيقرا إعلان الوظيفة ويكتب من خبرتك الحقيقية.',
    'Free to use. Every CV is written by an AI agent from the details you enter, so nothing in it is made up.': 'مجاني. كل سيرة بتتكتب بوكيل ذكاء اصطناعي من البيانات اللي بتدخلها، فمفيش حاجة فيها متألفة.',
    'Create my CV': 'أنشئ سيرتي الذاتية',
    'See how it works': 'شاهد طريقة العمل',
    'Designed to work with the world&apos;s leading platforms': 'مصمم للعمل مع أبرز المنصات العالمية',
    'ABOUT CAREERAI': 'عن CAREERAI',
    'Turn your experience into a career story that stands out.': 'حوّل خبرتك إلى قصة مهنية تبرز وسط المنافسة.',
    'CareerAI combines structured career expertise with advanced AI to help you present your skills with clarity and confidence.': 'يجمع CareerAI الخبرة المهنية المنظمة مع الذكاء الاصطناعي لمساعدتك على عرض مهاراتك بوضوح وثقة.',
    'Built for real hiring systems': 'مصمم لأنظمة التوظيف الحقيقية',
    'Optimized for humans and ATS software.': 'محسّن للموظفين وبرامج تتبع المتقدمين.',
    'Tailored to every opportunity': 'مخصص لكل فرصة',
    'Your CV adapts to each role and job description.': 'تتكيف سيرتك الذاتية مع كل وظيفة ووصف وظيفي.',
    'Private by design': 'خصوصية مضمونة',
    'Your career data stays under your control.': 'بياناتك المهنية تظل تحت سيطرتك.',
    'HOW IT WORKS': 'كيف يعمل',
    'From profile to application in three simple steps.': 'من بياناتك الشخصية إلى طلب التوظيف في ثلاث خطوات بسيطة.',
    'Share your experience': 'شارك خبرتك',
    'Add your background, skills, and achievements in a guided workspace.': 'أضف خلفيتك ومهاراتك وإنجازاتك في مساحة عمل موجهة.',
    'Choose your target role': 'اختر الوظيفة المستهدفة',
    'Paste a job description and let AI align your CV with its priorities.': 'الصق وصف الوظيفة ودع الذكاء الاصطناعي يطابق سيرتك مع متطلباتها.',
    'Refine and apply': 'راجع وقدّم',
    'Review a polished CV, customize it, and export it when ready.': 'راجع سيرة ذاتية احترافية وعدّلها وصدّرها عند جاهزيتها.',
    'AI CV BUILDER': 'باني السيرة بالذكاء الاصطناعي',
    'Create your professional CV': 'أنشئ سيرتك الذاتية الاحترافية',
    'AI assistant ready': 'المساعد الذكي جاهز',
    'AI is connected': 'الذكاء الاصطناعي متصل',
    'Add a Gemini API key to enable AI': 'ضيف مفتاح Gemini لتشغيل الذكاء الاصطناعي',
    'What the AI did': 'اللي عمله الذكاء الاصطناعي',
    'The AI is working on your CV...': 'الذكاء الاصطناعي بيكتب سيرتك دلوقتي...',
    'Scored the fit against the job posting': 'قيّم التوافق مع إعلان الوظيفة',
    'Wrote the CV': 'كتب السيرة الذاتية',
    'Gaps for this role': 'نواقص لهذه الوظيفة',
    'Personal information': 'البيانات الشخصية',
    'Full name': 'الاسم الكامل',
    'Professional title': 'المسمى الوظيفي',
    'Country': 'البلد',
    'Experience': 'الخبرة',
    'Skills': 'المهارات',
    'Top achievements': 'أهم الإنجازات',
    'Target job': 'الوظيفة المستهدفة',
    'Job title': 'المسمى الوظيفي',
    'Company': 'الشركة',
    'Job description': 'الوصف الوظيفي',
    'Find matching jobs': 'ابحث عن وظائف مطابقة',
    'Generate my CV': 'أنشئ سيرتي الذاتية',
    'Resume preview': 'معاينة السيرة الذاتية',
    'Download PDF': 'تحميل PDF',
    'Your CV preview will appear here': 'ستظهر معاينة سيرتك الذاتية هنا',
    'Complete your details and generate your professional resume.': 'أكمل بياناتك وأنشئ سيرتك الذاتية الاحترافية.',
    'MATCHING OPPORTUNITIES': 'الفرص المطابقة',
    'Jobs found for you': 'وظائف تم العثور عليها لك',
    'CONTACT US': 'اتصل بنا',
    'Have a question?': 'هل لديك سؤال؟',
    'We&apos;re here to help.': 'نحن هنا للمساعدة.',
    'Name': 'الاسم',
    'Email': 'البريد الإلكتروني',
    'Message': 'الرسالة',
    'Send message': 'إرسال الرسالة',
    'Build your next opportunity.': 'ابنِ فرصتك القادمة.',
    'About': 'عن التطبيق',
    'Contact': 'التواصل',
    'Privacy': 'الخصوصية',
    'CV Preview': 'معاينة السيرة',
    'Profile': 'الملف المهني',
  }

  const placeholders = {
    'Alex Morgan': 'أحمد محمد',
    'e.g. 5 years': 'مثال: 5 سنوات',
    'Product design, Figma, Research, Strategy': 'تصميم المنتج، Figma، البحث، الاستراتيجية',
    'Increased conversion by 24% through...': 'زادت معدلات التحويل بنسبة 24% من خلال...',
    'Senior Product Designer': 'مصمم منتجات أول',
    'Company name': 'اسم الشركة',
    'Paste the role requirements here...': 'الصق متطلبات الوظيفة هنا...',
    'Your name': 'اسمك',
    'you@example.com': 'you@example.com',
    'How can we help?': 'كيف يمكننا مساعدتك؟',
    'Email address': 'البريد الإلكتروني',
    'Welcome back': 'مرحبًا بعودتك',
    'Log in': 'تسجيل الدخول',
    'Don&apos;t have an account?': 'ليس لديك حساب؟',
    'Create one': 'أنشئ حسابًا',
  }

  let currentLanguage = localStorage.getItem('careerai-language') || 'en'

  // The last generated CV, kept so switching language can redraw the preview labels.
  let lastResult = null
  let lastProfile = null
  let lastJob = null

  const tr = (english) => (currentLanguage === 'ar' ? translations[english] || english : english)

  const applyLanguage = (language) => {
    currentLanguage = language
    localStorage.setItem('careerai-language', language)
    const isArabic = language === 'ar'
    document.documentElement.lang = language
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr'
    document.body.classList.toggle('rtl', isArabic)
    document.querySelector('#language-toggle').textContent = isArabic ? 'English' : 'العربية'

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    const textNodes = []
    while (walker.nextNode()) textNodes.push(walker.currentNode)
    textNodes.forEach((node) => {
      const text = node.textContent.trim()
      if (!text) return
      const translated = isArabic ? translations[text] : Object.entries(translations).find(([, arabic]) => arabic === text)?.[0]
      if (translated) node.textContent = node.textContent.replace(text, translated)
    })

    document.querySelectorAll('[placeholder]').forEach((field) => {
      const placeholder = field.getAttribute('placeholder')
      if (isArabic) {
        if (placeholders[placeholder]) field.placeholder = placeholders[placeholder]
      } else {
        const english = Object.entries(placeholders).find(([, arabic]) => arabic === placeholder)?.[0]
        if (english) field.placeholder = english
      }
    })
  }

  applyLanguage(currentLanguage)

  const setAiStatus = (ai) => {
    const pill = document.querySelector('.live-pill')
    if (!pill) return
    pill.innerHTML = `<i${ai ? '' : ' class="off"'}></i><span>${escapeHtml(tr(ai ? 'AI is connected' : 'Add a Gemini API key to enable AI'))}</span>`
  }

  fetch('/api/health')
    .then((response) => response.json())
    .then((health) => setAiStatus(Boolean(health.ai)))
    .catch(() => {})

  document.querySelector('#language-toggle').addEventListener('click', () => {
    applyLanguage(currentLanguage === 'en' ? 'ar' : 'en')
    if (lastResult) {
      renderResume(lastResult, lastProfile, lastJob)
      renderSteps(lastResult.steps)
    }
  })

  document.querySelectorAll('[data-scroll]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('.nav-links')?.classList.remove('open')
    document.getElementById(button.dataset.scroll)?.scrollIntoView({ behavior: 'smooth' })
  })
})

document.querySelector('.menu-button').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('open')
})

document.querySelector('[data-login]').addEventListener('click', () => {
  const backdrop = document.createElement('div')
  backdrop.className = 'modal-backdrop'
  backdrop.innerHTML = `
    <div class="login-modal" role="dialog" aria-modal="true" aria-labelledby="login-title">
      <button class="modal-close" type="button" aria-label="Close">×</button>
      <div class="modal-mark">AI</div><h2 id="login-title">Welcome back</h2><p>Log in to continue building your career.</p>
      <form><label>Email address<input type="email" placeholder="you@example.com"></label><label>Password<input type="password" placeholder="••••••••"></label><button class="primary-button" type="submit">Log in <span>→</span></button></form>
      <small>Don&apos;t have an account? <button type="button">Create one</button></small>
    </div>`
  document.body.append(backdrop)
  const close = () => backdrop.remove()
  backdrop.querySelector('.modal-close').addEventListener('click', close)
  backdrop.addEventListener('mousedown', (event) => event.target === backdrop && close())
  backdrop.querySelector('form').addEventListener('submit', (event) => event.preventDefault())
})

document.querySelector('#print-cv').addEventListener('click', () => window.print())

const escapeHtml = (value) => String(value ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;')

const searchJobs = async () => {
  const form = document.querySelector('#cv-form')
  const data = new FormData(form)
  const searchButton = document.querySelector('#search-jobs')
  const results = document.querySelector('#job-results')
  const list = document.querySelector('#job-list')
  const count = document.querySelector('#job-count')

  const profile = {
    title: data.get('title'),
    country: data.get('country'),
    skills: data.get('skills'),
  }
  const job = {
    title: data.get('jobTitle') || data.get('title'),
    company: data.get('company'),
    description: data.get('description'),
  }

  if (!job.title) {
    results.hidden = false
    list.innerHTML = currentLanguage === 'ar'
      ? '<p class="job-empty">أدخل المسمى الوظيفي المستهدف قبل البحث.</p>'
      : '<p class="job-empty">Enter a target job title before searching.</p>'
    count.textContent = currentLanguage === 'ar' ? '0 وظائف' : '0 matches'
    return
  }

  searchButton.disabled = true
  searchButton.textContent = currentLanguage === 'ar' ? 'جارٍ البحث عن الوظائف...' : 'Searching jobs...'
  results.hidden = false
  count.textContent = currentLanguage === 'ar' ? 'جارٍ البحث...' : 'Searching...'
  list.innerHTML = currentLanguage === 'ar'
    ? '<p class="job-loading">بندور في مواقع الوظائف العامة عن إعلانات مطابقة لمهاراتك...</p>'
    : '<p class="job-loading">Searching public job boards for postings that match your skills...</p>'

  try {
    const response = await fetch('/api/jobs/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profile, job, language: currentLanguage }),
    })
    const payload = await response.json()
    if (!response.ok) throw new Error(payload.error || 'Job search failed.')

    count.textContent = currentLanguage === 'ar'
      ? `${payload.count} من الوظائف`
      : `${payload.count} ${payload.count === 1 ? 'match' : 'matches'}`
    if (!payload.jobs.length) {
      list.innerHTML = currentLanguage === 'ar'
        ? '<p class="job-empty">لم نجد وظائف مطابقة. جرّب مسمى أشمل أو أضف مهارات أكثر.</p>'
        : '<p class="job-empty">No matching jobs found. Try a broader title or add more skills.</p>'
      return
    }

    list.innerHTML = payload.jobs.map((item) => `
      <article class="job-card">
        <div class="job-card-main">
          <span class="job-match">${escapeHtml(item.matchScore)}% ${currentLanguage === 'ar' ? 'مطابقة' : 'match'}</span>
          <h4>${escapeHtml(item.title)}</h4>
          <p>${escapeHtml(item.company)} • ${escapeHtml(item.location)}</p>
          <small>${escapeHtml(item.source)}${item.date ? ` • ${escapeHtml(item.date.slice(0, 10))}` : ''}</small>
        </div>
        <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${currentLanguage === 'ar' ? 'عرض الوظيفة' : 'View job'} <span>↗</span></a>
      </article>
    `).join('')
  } catch (error) {
    count.textContent = currentLanguage === 'ar' ? 'البحث غير متاح' : 'Search unavailable'
    list.innerHTML = `<p class="job-empty">${escapeHtml(error.message)}</p>`
  } finally {
    searchButton.disabled = false
    searchButton.innerHTML = currentLanguage === 'ar'
      ? 'ابحث عن وظائف مطابقة <span>→</span>'
      : 'Find matching jobs <span>→</span>'
  }
}

document.querySelector('#search-jobs').addEventListener('click', searchJobs)

const resumeLabels = () => (currentLanguage === 'ar'
  ? { summary: 'الملخص المهني', skills: 'المهارات', experience: 'الخبرات والإنجازات', target: 'الوظيفة المستهدفة', gaps: 'نواقص لهذه الوظيفة', unspecified: 'الخبرة غير محددة' }
  : { summary: 'Professional summary', skills: 'Skills', experience: 'Experience & achievements', target: 'Target role', gaps: 'Gaps for this role', unspecified: 'Experience not specified' })

const stepLabels = { score_fit: 'Scored the fit against the job posting', write_cv: 'Wrote the CV' }

const readError = (result) => {
  const known = {
    no_key: ['The server has no Gemini API key yet. Add GEMINI_API_KEY to .env and restart it.', 'السيرفر لسه مفيهوش مفتاح Gemini. ضيف GEMINI_API_KEY في ملف .env وأعد التشغيل.'],
    quota: ['The free Gemini quota is used up right now. Wait a minute and try again.', 'حصة Gemini المجانية خلصت دلوقتي. استنى دقيقة وجرب تاني.'],
    model_unavailable: ['The Gemini model set in .env is not available to this key. Check GEMINI_MODEL.', 'الموديل المكتوب في .env مش متاح للمفتاح ده. راجع GEMINI_MODEL.'],
    bad_key: ['The Gemini key was rejected. Check GEMINI_API_KEY in .env.', 'المفتاح مرفوض. راجع GEMINI_API_KEY في ملف .env.'],
    empty_profile: ['Add your name, skills or experience first so the AI has something real to write from.', 'اكتب اسمك أو مهاراتك الأول، عشان الذكاء الاصطناعي يكتب من معلومات حقيقية.'],
  }
  const pair = known[result?.code]
  if (pair) return currentLanguage === 'ar' ? pair[1] : pair[0]
  return result?.error || (currentLanguage === 'ar' ? 'تعذر إنشاء سيرتك الذاتية.' : 'Unable to generate your CV.')
}

const renderWorking = () => {
  document.querySelector('#agent-steps').innerHTML = `<li>${escapeHtml(tr('The AI is working on your CV...'))}</li>`
  document.querySelector('#agent-trace').hidden = false
}

const renderSteps = (steps) => {
  const box = document.querySelector('#agent-trace')
  const list = document.querySelector('#agent-steps')
  const items = (Array.isArray(steps) ? steps : []).filter((step) => step && step.tool)
  if (!items.length) {
    box.hidden = true
    list.innerHTML = ''
    return
  }
  list.innerHTML = items.map((step) => `<li><b>${escapeHtml(tr(stepLabels[step.tool] || step.tool))}</b>${step.detail ? `<span>${escapeHtml(step.detail)}</span>` : ''}</li>`).join('')
  box.hidden = false
}

const renderResume = (result, profile, job) => {
  const labels = resumeLabels()
  const skills = Array.isArray(result.skills) ? result.skills : []
  const bullets = Array.isArray(result.bullets) ? result.bullets : []
  const gaps = Array.isArray(result.gaps) ? result.gaps : []
  const name = escapeHtml(profile.name) || (currentLanguage === 'ar' ? 'سيرتك الذاتية' : 'Your CV')
  document.querySelector('#resume-paper').innerHTML = `
      <header><h3>${name}</h3><p>${escapeHtml(profile.title)}</p><small>${escapeHtml(profile.country)}${profile.experience ? ` • ${escapeHtml(profile.experience)}` : ` • ${labels.unspecified}`}</small></header>
      <section><h4>${labels.summary}</h4><p>${escapeHtml(result.summary)}</p></section>
      ${skills.length ? `<section><h4>${labels.skills}</h4><div class="skill-tags">${skills.map((skill) => `<span>${escapeHtml(skill)}</span>`).join('')}</div></section>` : ''}
      ${bullets.length ? `<section><h4>${labels.experience}</h4>${bullets.map((bullet) => `<p>• ${escapeHtml(bullet)}</p>`).join('')}</section>` : ''}
      ${job.title ? `<section><h4>${labels.target}</h4><p>${escapeHtml(job.title)}${job.company ? ` — ${escapeHtml(job.company)}` : ''}</p></section>` : ''}
      ${gaps.length ? `<section class="resume-gaps"><h4>${labels.gaps}</h4>${gaps.map((gap) => `<p>• ${escapeHtml(gap)}</p>`).join('')}</section>` : ''}`
}

document.querySelector('#cv-form').addEventListener('submit', async (event) => {
  event.preventDefault()
  const form = event.currentTarget
  const data = new FormData(form)
  const generateButton = form.querySelector('.generate')
  const errorElement = form.querySelector('.form-error')
  generateButton.disabled = true
  generateButton.innerHTML = currentLanguage === 'ar' ? 'جارٍ الإنشاء...' : 'Generating...'
  errorElement.hidden = true
  renderWorking()

  const profile = {
    name: data.get('name'),
    title: data.get('title'),
    country: data.get('country'),
    experience: data.get('experience'),
    skills: data.get('skills'),
    achievements: data.get('achievements'),
  }
  const job = { title: data.get('jobTitle'), company: data.get('company'), description: data.get('description') }

  try {
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profile, job, language: currentLanguage }),
    })
    const result = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(readError(result))
    renderResume(result, profile, job)
    renderSteps(result.steps)
    lastResult = result
    lastProfile = profile
    lastJob = job
    if (job.title || profile.title) await searchJobs()
  } catch (error) {
    errorElement.textContent = error.message
    errorElement.hidden = false
    renderSteps([])
  } finally {
    generateButton.disabled = false
    generateButton.innerHTML = currentLanguage === 'ar'
      ? 'أنشئ سيرتي الذاتية <span>→</span>'
      : 'Generate my CV <span>→</span>'
  }
})

document.querySelector('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault()
  const button = event.currentTarget.querySelector('button')
  const data = new FormData(event.currentTarget)
  button.disabled = true
  button.innerHTML = currentLanguage === 'ar' ? 'جارٍ الإرسال...' : 'Sending...'
  fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: data.get('name'),
      email: data.get('email'),
      message: data.get('message'),
    }),
  })
    .then(async (response) => {
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.error || 'Unable to send message.')
      button.innerHTML = currentLanguage === 'ar' ? 'تم الاستلام (تجريبي) ✓' : 'Message received (demo) ✓'
      event.currentTarget.reset()
    })
    .catch((error) => {
      button.innerHTML = currentLanguage === 'ar' ? 'تعذر الإرسال — حاول مرة أخرى' : `${error.message}`
    })
    .finally(() => {
      button.disabled = false
      setTimeout(() => {
        button.innerHTML = currentLanguage === 'ar' ? 'إرسال الرسالة <span>→</span>' : 'Send message <span>→</span>'
      }, 2200)
    })
})

// Install support: the service worker only runs in the production build, so the
// Vite dev server and its /api proxy stay untouched during development.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // A failed registration only costs the offline shell; the app still works.
    })
  })
}
