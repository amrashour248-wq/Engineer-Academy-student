window.addEventListener('DOMContentLoaded', () => {
  
    document.title = "Engineer Academy System";
  // ========= 🎬 إنشاء overlay (نجوم + وميض + لوجو) =========
    let isLoginOverlay = false; // فلاغ يحدد هل الستارة بتاعة اللوجين ولا لأ
  let overlay = document.createElement('div');
  overlay.id = 'intro-overlay';
  overlay.innerHTML = `
    <canvas id="stars-canvas"></canvas>
    <div id="flash"></div>
    <img id="logo-flash" src="https://i.ibb.co/JR72L1Dy/Screenshot-2025-03-20-140321-removebg-preview-2.png" />
  `;
  document.body.appendChild(overlay);

  // تحميل الصورة مسبقًا لتقليل التأخير
  const preloadImage = new Image();
  preloadImage.src = 'https://i.ibb.co/JR72L1Dy/Screenshot-2025-03-20-140321-removebg-preview-2.png';

  // إزالة overlay بعد انتهاء الأنيميشن (1.6 ثانية)
  setTimeout(() => { 
    if (overlay.parentNode) overlay.remove(); 
  }, 1600);

  // ========= 🎨 ستايلات الستارة =========
  const style = document.createElement('style');
  style.innerHTML = `
    .pageloader, .infraloader { display: none !important; opacity: 0 !important; visibility: hidden !important; }
    .hero-banner, .fadeInLeft, .preFadeInLeft { animation: none !important; box-shadow: none !important; }
    .login-form, .student-form, .teacher-form { display: block !important; background: #000; }

    #intro-overlay {
      position: fixed; top: 0; left: 0;
      width: 100%; height: 100%;
      background: #000;
      display: flex; flex-direction: column; justify-content: center; align-items: center;
      z-index: 10000; pointer-events: none; overflow: hidden;
    }
    #flash {
      position: absolute; width: 100%; height: 100%;
      background: radial-gradient(circle, rgba(255,215,0,0.4) 0%, rgba(0,0,0,0) 70%);
      animation: flashAnim 1.5s ease-in-out forwards;
      z-index: 2;
    }
    @keyframes flashAnim { 0% {opacity:0;} 50% {opacity:1;} 100% {opacity:0;} }
    #logo-flash {
      width: 250px; height: auto;
      animation: logoAnim 1.5s ease-in-out forwards;
      z-index: 3;
    }
    @keyframes logoAnim { 0% {transform:scale(0); opacity:0;} 50% {transform:scale(1.3); opacity:1;} 100% {transform:scale(1); opacity:1;} }

    /* Canvas خلفية النجوم */
    #stars-canvas {
      position: absolute;
      top: 0; left: 0;
      width: 100%; height: 100%;
      z-index: 1;
      background: black;
    }
  `;
  document.head.appendChild(style);

  // ========= 🌌 Canvas النجوم =========
  let canvas = overlay.querySelector('#stars-canvas');
  let ctx = canvas.getContext('2d');
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  let stars = Array.from({ length: 150 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 1.5,
    speed: Math.random() * 0.5 + 0.2,
    color: Math.random() > 0.5 ? "white" : "gold",
    opacity: Math.random()
  }));

  let animationId = null;
  function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(star => {
      ctx.beginPath();
      ctx.globalAlpha = star.opacity;
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = star.color;
      ctx.fill();
    });
  }
  function updateStars() {
    stars.forEach(star => {
      star.y += star.speed;
      star.opacity += (Math.random() - 0.5) * 0.05;
      if (star.opacity < 0.2) star.opacity = 0.2;
      if (star.opacity > 1) star.opacity = 1;
      if (star.y > canvas.height) {
        star.y = 0;
        star.x = Math.random() * canvas.width;
      }
    });
  }
  function animateStars() {
    drawStars();
    updateStars();
    animationId = requestAnimationFrame(animateStars);
  }
  animateStars();

  // ========= 🟡 تشغيل الستارة عند الضغط على زر Login =========
  const loginBtn = document.querySelector('button[type="submit"]');
  if (loginBtn) {
    // دالة معالجة النقر
    const handleLoginClick = () => {
      // إزالة أي overlay موجود لمنع التكرار
      const existingOverlay = document.querySelector('#intro-overlay');
      if (existingOverlay) {
        existingOverlay.remove();
        if (animationId) cancelAnimationFrame(animationId); // إيقاف أنيميشن النجوم السابق
              isLoginOverlay = true; // نخلي الفلاغ صح وقت ما يضغط على زر اللوجين

      }

      // إنشاء overlay جديد
      overlay = document.createElement('div');
      overlay.id = 'intro-overlay';
      overlay.innerHTML = `
        <canvas id="stars-canvas"></canvas>
        <div id="flash"></div>
        <img id="logo-flash" src="https://i.ibb.co/JR72L1Dy/Screenshot-2025-03-20-140321-removebg-preview-2.png" />
      `;
      document.body.appendChild(overlay);

      // إعادة تهيئة الكانفاس والنجوم
      canvas = overlay.querySelector('#stars-canvas');
      ctx = canvas.getContext('2d');
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      stars = Array.from({ length: 150 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5,
        speed: Math.random() * 0.5 + 0.2,
        color: Math.random() > 0.5 ? "white" : "gold",
        opacity: Math.random()
      }));

      drawStars();
      updateStars();
      animationId = requestAnimationFrame(animateStars);

      // إعادة ضبط حجم الكانفاس عند تغيير حجم النافذة
      window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      });

      // ضمان إظهار الـ overlay
      overlay.style.display = "flex";
      // إزالة الـ overlay بعد 1.6 ثانية من الظهور
      setTimeout(() => {
        if (overlay.parentNode) {
          overlay.remove();
          if (animationId) cancelAnimationFrame(animationId);
        }
      }, 3000);
    };

    // إزالة أي مستمعات سابقة لمنع التكرار
    loginBtn.removeEventListener('click', handleLoginClick);
    loginBtn.addEventListener('click', handleLoginClick);
  }

  // ========= 🟢 إزالة الستارة بعد تحميل الصفحة =========
  window.addEventListener("load", () => {
    if (overlay.style.display === "flex" && overlay.parentNode) {
      setTimeout(() => {
        if (overlay.parentNode) {
          overlay.remove();
          if (animationId) cancelAnimationFrame(animationId);
        }
      }, 3000);
    }
  });

  // ========= 🔧 تعديلات صفحة signin.php =========
  const currentURL = window.location.href;
  if (currentURL.includes('signin.php')) {
    // حذف الـ Admin والـ Employee

// حذف الـ Labels المرتبطة بهم
document.querySelectorAll('label[for="P"], label[for="L"]').forEach(el => el.remove());
const studentRadio = document.getElementById('A');
if (studentRadio) studentRadio.checked = true;

    // تعديل اللوجو
    const logo = document.querySelector('.hero-heading .top-logo');
    if (logo) {
      logo.src = 'https://i.ibb.co/JR72L1Dy/Screenshot-2025-03-20-140321-removebg-preview-2.png';
      logo.style.height = '250px';
      logo.style.width = 'auto';
      logo.style.display = 'block';
      logo.style.margin = '150px auto 0 auto';
    }

    // اللوجو لينك
    const logoLink = document.querySelector('.hero-heading .section.has-text-centered a');
    if (logoLink) {
      logoLink.href = 'https://www.facebook.com/engineeracademy01';
      logoLink.target = '_blank';
    }

    // ألوان الصفحة
    document.body.style.backgroundColor = '#000';
    document.body.style.color = '#FFD700';

    // ستايل الإنبتات
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(el => {
      el.style.backgroundColor = '#222';
      el.style.color = '#FFD700';
      el.style.border = '1px solid #FFD700';
    });

    // placeholder ذهبي
    const placeholderStyle = document.createElement('style');
    placeholderStyle.innerHTML = `
      ::placeholder { color: #FFD700 !important; opacity: 1; }
      :-ms-input-placeholder { color: #FFD700 !important; }
      ::-ms-input-placeholder { color: #FFD700 !important; }
    `;
    document.head.appendChild(placeholderStyle);

    // أيقونات
    const fieldIcons = document.querySelectorAll('.field .icon.is-left i');
    fieldIcons.forEach(icon => { icon.style.color = '#FFD700'; });

    // الأزرار
    const buttons = document.querySelectorAll('button, .btn');
    buttons.forEach(el => {
      el.style.backgroundColor = '#FFD700';
      el.style.color = '#000';
      el.style.fontWeight = 'bold';
      el.style.borderRadius = '8px';
      el.style.padding = '10px 20px';
    });

    // اللينكات الزيادة
    const noAccountLink = document.querySelector('.hero-heading .no-account-link');
    if (noAccountLink) noAccountLink.remove();

    // radio style
    const radioLabels = document.querySelectorAll('div[data-toggle="buttons"] label');
    radioLabels.forEach(label => {
      label.style.color = '#FFD700';
      label.style.transition = 'all 0.3s';
      label.style.borderRadius = '8px';
      label.style.padding = '10px';
      label.style.border = '1px solid #FFD700';
    });

    const radios = document.querySelectorAll('div[data-toggle="buttons"] input[type="radio"]');
    radios.forEach(radio => {
      const label = document.querySelector(`label[for="${radio.id}"]`);
      if (radio.checked && label) { label.style.backgroundColor = '#FFD700'; label.style.color = '#000'; }
      radio.addEventListener('change', () => {
        radioLabels.forEach(l => { l.style.backgroundColor = ''; l.style.color = '#FFD700'; });
        const selectedLabel = document.querySelector(`label[for="${radio.id}"]`);
        if (selectedLabel) { selectedLabel.style.backgroundColor = '#FFD700'; selectedLabel.style.color = '#000'; }
      });
    });

    // النصوص
    const bannerTitle = document.querySelector('.hero-banner h2.title');
    if (bannerTitle) {
      bannerTitle.textContent = 'Your child future';
      bannerTitle.style.marginTop = '110px';
      bannerTitle.style.setProperty('color', '#FFD700', 'important');
    }

    const bannerSubtitle = document.querySelector('.hero-banner h3.subtitle');
    if (bannerSubtitle) {
      bannerSubtitle.textContent = 'Access all your student’s information in one place: grades, attendance, assignments, activities, and reports';
      bannerSubtitle.style.marginTop = '10px';
      bannerSubtitle.style.setProperty('color', '#FFD700', 'important');
    }

    const banner = document.querySelector('.hero-banner .hero');
    if (banner) { banner.style.backgroundColor = '#000'; }

    const forms = document.querySelectorAll('.login-form, .student-form, .teacher-form');
    forms.forEach(f => {
      f.style.display = 'block'; f.style.opacity = '1'; f.style.visibility = 'visible'; f.style.position = 'relative'; f.style.zIndex = '10';
    });

    // إخفاء كامل لـ Forgot password + الإيميل + زر reset
    function hideRecoverFull() {
      const recoverSection = document.getElementById('recover');
      if (recoverSection) recoverSection.remove();

      const forgetInput = document.getElementById('forget');
      if (forgetInput) forgetInput.remove();

      const forgetButton = document.getElementById('forgetbutton');
      if (forgetButton) forgetButton.remove();
    }
    hideRecoverFull();
    const observer = new MutationObserver(hideRecoverFull);
    observer.observe(document.body, { childList: true, subtree: true });

    // زر Get Started
    const getStartedBtn = document.querySelector('.hero-banner a.button.button-cta');
    if (getStartedBtn) {
      getStartedBtn.href = 'https://www.facebook.com/engineeracademy01';
      getStartedBtn.target = '_blank';
      getStartedBtn.style.backgroundColor = '#FFD700';
      getStartedBtn.style.color = '#000';
      getStartedBtn.style.border = '1px solid #FFD700';
      getStartedBtn.style.fontWeight = 'bold';
      getStartedBtn.style.borderRadius = '8px';
      getStartedBtn.style.padding = '10px 20px';
      getStartedBtn.style.transition = 'all 0.3s';
      getStartedBtn.addEventListener('mouseover', () => { getStartedBtn.style.backgroundColor = '#FFC700'; });
      getStartedBtn.addEventListener('mouseout', () => { getStartedBtn.style.backgroundColor = '#FFD700'; });
    }

    // صورة البنر
    const bannerImage = document.querySelector('.hero-banner .login-city');
    if (bannerImage) {
      bannerImage.src = 'https://i.ibb.co/pjLZFTC5/15464029526.png';
      bannerImage.style.width = '40%';
      bannerImage.style.display = 'block';
      bannerImage.style.marginLeft = 'auto';
      bannerImage.style.marginRight = 'auto';
      bannerImage.style.paddingTop = '0px';
      bannerImage.style.marginBottom = '100px';
    }
    
  }













if (window.location.href.includes("EmployeePortal") || 
    window.location.href.includes("StudentPortal")) {
      




  const modifyLogo = () => {
    const logoLink = document.querySelector(".navbar-logo a[href='https://eskooly.com']");
    const logoImg = document.querySelector("img.img-fluid.m-l-30");
    if (logoImg && logoLink) {
      logoImg.src = "https://i.ibb.co/JR72L1Dy/Screenshot-2025-03-20-140321-removebg-preview-2.png";
      logoImg.style.maxHeight = "100px";
      logoImg.style.width = "auto";

      logoLink.href = "https://www.facebook.com/engineeracademy01";
      logoLink.target = "_blank";
      logoLink.rel = "noopener noreferrer";
      return true;
    }
    return false;
  };

  const modifyNav = () => {
    const navBar = document.querySelector("nav.pcoded-header");
    if (navBar) {
      navBar.style.setProperty("background", "black", "important");
      navBar.style.setProperty("background-color", "black", "important");
      navBar.removeAttribute("header-theme");

      const icons = navBar.querySelectorAll("i, span, a");
      icons.forEach(el => el.style.setProperty("color", "gold", "important"));

      const appStoreItem = navBar.querySelector('li.header-notification a[href*="apple.com"]')?.closest("li");
      const playStoreItem = navBar.querySelector('li.header-notification a[href*="play.google.com"]')?.closest("li");
      if (appStoreItem) appStoreItem.remove();
      if (playStoreItem) playStoreItem.remove();
      return true;
    }
    return false;
  };

  const modifyBody = () => {
    const mainContainer = document.querySelector(".pcoded-main-container");
    if (mainContainer) {
      const mainBg = window.getComputedStyle(mainContainer).backgroundColor;
      document.body.style.backgroundColor = mainBg;
      document.body.style.transition = "background-color 0.2s ease";
      return true;
    }
    return false;
  };

  const modifyP = () => {
    const pElement = document.querySelector(".m-round p i.fa-futbol-o")?.closest("p");
    if (!pElement) return;

    const icon = pElement.querySelector("i");
    if (icon) icon.className = "fa fa-star";

    pElement.childNodes.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) {
            node.textContent = " General Behavior";
        }
    });
  };

  const removeAffectiveDomainTD = () => {
    document.querySelectorAll('div.m-round').forEach(div => {
      const p = div.querySelector('p');
      if (p && p.textContent.includes("AFFECTIVE DOMAINS")) {
          div.remove();
      }
    });
  };

  const addAcademicRules = () => {
    document.querySelectorAll('div.row-fluid[style*="background:white"]').forEach(div => {
        const strongEl = div.querySelector('strong.f-14.m-gray');
        if (strongEl && strongEl.textContent.includes("Rules And Regulations")) {
            div.innerHTML = `
                <div style="direction: rtl; font-weight: bold; text-align: right;">
                    <strong class="f-14 m-gray">القواعد واللوائح الأكاديمية: </strong>
                    <div>1. تم وضع هذه القواعد بالتعاون مع مجتمع الأكاديمية لضمان بيئة تعليمية مثالية وآمنة لجميع الطلاب.</div>
                    <div>2. تهدف القواعد إلى تعزيز الانضباط، الاحترام المتبادل، والتطوير المهني والشخصي للطلاب ضمن بيئة البرمجة والتكنولوجيا.</div>
                    <div>3. يُتوقع من الطلاب الالتزام بالقواعد أثناء التواجد في الأكاديمية، المشاركة في الدورات، أو تمثيل الأكاديمية في أي نشاط متعلق بها.</div>
                    <div>4. حضور جميع الجلسات والدروس بانتظام والانتهاء من المهام المقررة ضمن المواعيد المحددة.</div>
                    <div>5. عدم تجاوز نسبة الغياب 40%، وفي حال تجاوزها يتم اتخاذ قرار الفصل الأكاديمي.</div>
                    <div>6. في حال غياب الطالب عن جلسة واحدة، يُمكن تعويضها مجانًا، أما الغياب عن الجلسة الثانية يتم تعويضها بمقابل مالي قدره 100 جنيه للجلسة الواحدة.</div>
                    <div>7. احترام زملائهم والمهندسين بغض النظر عن الخلفية الثقافية أو الدينية أو الجنسية.</div>
                    <div>8. الالتزام بأخلاقيات الواجبات الدراسية وعدم الغش أو نسخ أعمال الآخرين.</div>
                    <div>9. الحفاظ على معدات الأكاديمية وأجهزة الحاسوب في حالة جيدة وعدم العبث بها.</div>
                    <div>10. مسؤولية الطالب وولي أمره عن أي تلف أو ضرر يصدر عنه ضمن مرافق الأكاديمية.</div>
                    <div>11. اتباع التعليمات الصادرة عن المهندسين وإدارة الأكاديمية بدقة واهتمام.</div>
                    <div>12. التصرف بطريقة مهنية ومهذبة داخل الأكاديمية وخارجها عند تمثيل الأكاديمية.</div>
                    <div>13. الحفاظ على نظافة البيئة الأكاديمية وتنظيم مساحة العمل الخاصة بهم.</div>
                </div>
            `;
        }
        
    });
    document.querySelectorAll('div.row-fluid span.f-10.m-gray ').forEach(span => {
    if (span.textContent.trim() === "Father Name") {
        span.textContent = "اسم الأب";
    }
      if (span.textContent.trim() === "Mother Name") {
        span.textContent = "اسم الأم";
      }
           if (span.textContent.trim() === "Mobile No") {
        span.textContent = "رقم الهاتف";
    }
        if (span.textContent.trim() === "Follower") {
        span.textContent = "متابع";
    }
        if (span.textContent.trim() === "Profession") {
        span.textContent = "المهنة";
    }
       if (span.textContent.trim() === "Orphan Student") {
        span.textContent = "طالب يتيم";
       }
         if (span.textContent.trim() === "Education") {
        span.textContent = "المستوى التعليمي";
    }
       if (span.textContent.trim() === "Any Additional Note") {
        span.textContent = " معدل الذكاء";
    }
     if (span.textContent.trim() === "Serial No") {
        span.textContent = "الرقم التسلسلي";
    }
     if (span.textContent.trim() === "Registration No") {
        span.textContent = "ID رقم";
    }
     if (span.textContent.trim() === "Student Name") {
        span.textContent = "اسم الطالب";
    }
      if (span.textContent.trim() === "Class") {
        span.textContent = "الصف";
    }
      if (span.textContent.trim() === "Date Of Birth") {
        span.textContent = "تاريخ الميلاد";
    }
      if (span.textContent.trim() === "Student Number") {
        span.textContent = "رقم الطالب";
    }
       if (span.textContent.trim() === "Gender") {
        span.textContent = "النوع";
    }
      if (span.textContent.trim() === "Date of Admission") {
        span.textContent = "تاريخ القبول";
    }
    if (span.textContent.trim() === "Discount In Fee") {
        span.textContent = "الخصم في الرسوم";
    }
     if (span.textContent.trim() === "Username") {
        span.textContent = "اسم المستخدم";
    }
      if (span.textContent.trim() === "Password") {
        span.textContent = "كلمة المرور";
    }
    if (span.textContent.trim() === "Total Siblings") {
        span.textContent = "عدد الأشقاء";
    }
    if (span.textContent.trim() === "Family" || span.textContent.trim() === "العائلة") {
        const parentDiv = span.closest('div');
        if (parentDiv) parentDiv.style.display = "none";
    }
    if (span.textContent.trim() === "Address") {
        span.textContent = "العنوان";
    }
});
document.querySelectorAll('div.row.footer').forEach(row => {
    row.querySelectorAll('div.col-6').forEach(div => {
        if (div.textContent.includes("Signature of Authority")) {
            div.innerHTML = `
                <div style="margin-top:15px; text-align:center; font-size:14px; font-weight:bold;">ختم الاكادميه</div>
                <div style="margin-top:10px; text-align:center;">
                    <div style="display:inline-block; width:100px; border-bottom:1px solid #999; margin-right:10px;"></div>
                    <div style="display:inline-block; width:100px; border-bottom:1px solid #999;"></div>
                </div>
            `;
        }

        if (div.textContent.includes("Institute Stamp")) {
            div.innerHTML = `
                <div style="margin-top:15px; text-align:center; font-size:14px; font-weight:bold;"> توقيع المدير العام </div>
                <div style="margin-top:10px; text-align:center;">
                    <div style="display:inline-block; width:100px; border-bottom:1px solid #999; margin-right:10px;"></div>
                    <div style="display:inline-block; width:100px; border-bottom:1px solid #999;"></div>
                </div>
            `;
        }
    });
});




const interval = setInterval(() => {
    if (translateAndStyleFormFullGoldDark()) clearInterval(interval);
}, 200);














  };
  
  

  // استدعاء التعديلات فور تحميل الصفحة
  modifyLogo();
  modifyNav();
  modifyBody();
  modifyP();
  removeAffectiveDomainTD();
  addAcademicRules();





  // مراقبة DOM للتأكد من تطبيق التعديلات على العناصر الديناميكية
  const observer = new MutationObserver(() => {
    modifyLogo();
    modifyNav();
    modifyBody();
    modifyP();
    removeAffectiveDomainTD();
    addAcademicRules();



  });
  observer.observe(document.body, { childList: true, subtree: true });

  //
  //
  //
  //
  //
  //
  //
  //
  //
  //
  //
  //
  //
  //
  //











  //
  //
  //
  //
  //
  //
  //
  //
  //
  //

}
if (window.location.href.includes("StudentPortal")){
  document.querySelectorAll('.pcoded-item .pcoded-mtext').forEach(span => {
 if (span.textContent.trim() === "Dashboard") {
        span.innerHTML = "<b>الرئيسية</b>";
    }
    if (span.textContent.trim() === "Admission Letter") {
        span.innerHTML = "<b>خطاب القبول</b>";
    }
    if (span.textContent.trim() === "Paid Fee Recipt") {
        span.innerHTML = "<b>إيصال الرسوم المدفوعة</b>";
    }
    if (span.textContent.trim() === "My Timetable") {
        span.innerHTML = "<b>جدولي الدراسي</b>";
    }
    if (span.textContent.trim() === "My Report Card") {
        span.innerHTML = "<b>بطاقة المتابعة</b>";
    }
    if (span.textContent.trim() === "Test Results") {
        span.innerHTML = "<b>نتائج الاختبارات</b>";
    }
    if (span.textContent.trim() === "Exam Result") {
        span.innerHTML = "<b>نتائج الامتحانات</b>";
    }
    if (span.textContent.trim() === "Home Assignments") {
        span.innerHTML = "<b>الواجبات المنزلية</b>";
    }
    if (span.textContent.trim() === "Online Store") {
        span.innerHTML = "<b>المتجر الإلكتروني</b>";
    }
    if (span.textContent.trim() === "Messaging") {
        span.innerHTML = "<b>الرسائل</b>";
    }
    if (span.textContent.trim() === "Live Class") {
        span.innerHTML = "<b>الحصة أونلاين</b>";
    }
    if (span.textContent.trim() === "Account Settings") {
        span.innerHTML = "<b>إعدادات الحساب</b>";
    }
    if (span.textContent.trim() === "Log out") {
        span.innerHTML = "<b>تسجيل الخروج</b>";
    }
});
document.querySelectorAll('table.bg-m-gray td').forEach(td => {
    let text = td.textContent.trim();

    if (text === "Registration/ID") {
        td.innerHTML = "<b style='font-weight:600;font-size:15px;'>رقم التسجيل / الهوية</b>";
    }
    if (text === "Class") {
        td.innerHTML = "<b style='font-weight:600;font-size:15px;'>الصف</b>";
    }
    if (text === "Name") {
        td.innerHTML = "<b style='font-weight:600;font-size:15px;'>الاسم</b>";
    }
    if (text === "Fee Month") {
        td.innerHTML = "<b style='font-weight:600;font-size:15px;'>شهر الرسوم</b>";
    }
    if (text === "Total Amount") {
        td.innerHTML = "<b style='font-weight:600;font-size:15px;'>إجمالي المبلغ</b>";
    }
    if (text === "Deposit") {
        td.innerHTML = "<b style='font-weight:600;font-size:15px;'>المدفوع</b>";
    }
    if (text === "Remainings") {
        td.innerHTML = "<b style='font-weight:600;font-size:15px;'>المتبقي</b>";
    }

    // ✅ ترجمة الشهور مع خط سميك
    td.innerHTML = td.innerHTML
        .replace("January", "<b style='font-weight:600;font-size:15px;'>يناير</b>")
        .replace("February", "<b style='font-weight:600;font-size:15px;'>فبراير</b>")
        .replace("March", "<b style='font-weight:600;font-size:15px;'>مارس</b>")
        .replace("April", "<b style='font-weight:600;font-size:15px;'>أبريل</b>")
        .replace("May", "<b style='font-weight:600;font-size:15px;'>مايو</b>")
        .replace("June", "<b style='font-weight:600;font-size:15px;'>يونيو</b>")
        .replace("July", "<b style='font-weight:600;font-size:15px;'>يوليو</b>")
        .replace("August", "<b style='font-weight:600;font-size:15px;'>أغسطس</b>")
        .replace("September", "<b style='font-weight:600;font-size:15px;'>سبتمبر</b>")
        .replace("October", "<b style='font-weight:600;font-size:15px;'>أكتوبر</b>")
        .replace("November", "<b style='font-weight:600;font-size:15px;'>نوفمبر</b>")
        .replace("December", "<b style='font-weight:600;font-size:15px;'>ديسمبر</b>");
});
document.querySelectorAll('strong.gradient-blue.f-16').forEach(span => {
    if (span.textContent.trim() === "Attendance Report") {
        span.textContent = "تقرير الحضور";
        span.style.fontSize = "20px";
        span.style.fontWeight = "900";
        span.style.direction = "rtl";
        span.style.textAlign = "right";
        span.style.display = "block";

        // رقم Attendance Report
        let numberDiv = span.previousElementSibling;
        if (numberDiv && numberDiv.classList.contains("bg-gradient-blue")) {
            numberDiv.style.float = "right";
            numberDiv.style.marginRight = "0";
            numberDiv.style.marginLeft = "5px"; // مسافة بسيطة بين الرقم والنص
        }
    }

    if (span.textContent.trim() === "Class Tests Report") {
        span.textContent = "تقرير اختبارات الفصل";
        span.style.fontSize = "20px";
        span.style.fontWeight = "900";
        span.style.direction = "rtl";
        span.style.textAlign = "right";
        span.style.display = "block";

        // رقم Class Tests Report
        let numberDiv = span.previousElementSibling;
        if (numberDiv && numberDiv.classList.contains("bg-gradient-blue")) {
            numberDiv.style.float = "right";
            numberDiv.style.marginRight = "0";
            numberDiv.style.marginLeft = "5px";
        }
        document.querySelectorAll('.col-3 .block1 .title1').forEach(span => {
    if (span.textContent.trim() === "Overall") {
        span.textContent = "إجمالي";
        span.style.fontSize = "16px"; 
        span.style.fontWeight = "900"; 
    }
});

document.querySelectorAll('.col-3 button font.m-orange').forEach(span => {
    if (span.textContent.trim() === "ABSENT") {
        span.textContent = "غياب";
        span.style.fontSize = "14px"; 
        span.style.fontWeight = "900"; 
    }
});




document.querySelectorAll('.col-3 button span.m-gray').forEach(span => {
    if (span.textContent.trim().includes("Today")) {
        span.textContent = "اليوم";
        span.style.fontSize = "12px"; 
        span.style.fontWeight = "900"; 
    }
});
document.querySelectorAll('font.m-gray').forEach(span => {
    if (span.textContent.trim() === "NOT MARKED") {
        span.textContent = "غير محدد";
        span.style.fontSize = "15px"; 
        span.style.fontWeight = "900"; 
    }
});
document.querySelectorAll('span.m-gray').forEach(span => {
    if (span.textContent.trim() === "Yesterday") {
        span.textContent = "أمس";
        span.style.fontSize = "12px"; 
        span.style.fontWeight = "900"; 
    }
});
// قاموس للترجمة
const statusMap = {
    "PRESENT": { text: "حاضر", icon: "fa-check", color: "m-green" },
    "ABSENT":  { text: "غائب",  icon: "fa-times", color: "m-red" },
    "LATE":    { text: "متأخر", icon: "fa-clock-o", color: "m-orange" }
};

// نبحث عن كل عناصر font اللي لها أي كلاس من ألوان الحضور
document.querySelectorAll('font.m-green, font.m-red, font.m-orange').forEach(font => {
    let txt = font.textContent.trim();

    if (statusMap[txt]) {
        let st = statusMap[txt];
        font.innerHTML = `<i class="fa ${st.icon}"></i> ${st.text}`;
        font.className = st.color; // نخلي اللون مضبوط
        font.style.fontSize = "15px";
        font.style.fontWeight = "bold";
    }
});



    }


  });
document.querySelectorAll(".row .col-4 p").forEach(p => {
    if (p.textContent.includes("This Month")) {
        p.innerHTML = p.innerHTML.replace("This Month", "هذا الشهر");
        p.style.direction = "rtl";
        p.style.textAlign = "right";
        p.style.fontWeight = "bold";

        // تعديل الـ span جوا النص
        let span = p.querySelector(".f-right");
        if (span) {
            span.style.float = "left"; // أو span.style.removeProperty("float");
            span.style.marginRight = "5px"; // عشان يبقى منظم
        }
    }
});

document.querySelectorAll("h6.f-12").forEach(h6 => {
    if (h6.textContent.includes("ABSENTS")) {
        h6.textContent = "الغياب"; // الترجمة
        h6.style.direction = "rtl";
        h6.style.textAlign = "right";
        h6.style.fontWeight = "bold";
        h6.style.fontSize = "14px"; // أكبر شوية
    }
    if (h6.textContent.includes("LEAVES")) {
        h6.textContent = "الإجازات"; // الترجمة
        h6.style.direction = "rtl";
        h6.style.textAlign = "right";
        h6.style.fontWeight = "bold";
        h6.style.fontSize = "14px"; // أكبر شوية
    }
    if (h6.textContent.includes("PRESENTS")) {
        h6.textContent = "الحضور"; // الترجمة
        h6.style.direction = "rtl";
        h6.style.textAlign = "right";
        h6.style.fontWeight = "bold";
        h6.style.fontSize = "14px"; // أكبر شوية
    }
    
});
document.querySelectorAll("div.col-4").forEach(col => {
    // تعديل h6
    const h6 = col.querySelector("h6.f-12");
    if (h6) {
        if (h6.textContent.includes("OBTAINED")) {
            h6.textContent = "الحصول على";
            h6.style.direction = "rtl";
            h6.style.textAlign = "right";
            h6.style.fontWeight = "bold";
            h6.style.fontSize = "14px";
        }
        if (h6.textContent.includes("TOTAL")) {
            h6.textContent = "الإجمالي";
            h6.style.direction = "rtl";
            h6.style.textAlign = "right";
            h6.style.fontWeight = "bold";
            h6.style.fontSize = "14px";
        }
    }

    // تعديل p الصغير
    const pSmall = col.querySelector("p.m-b-0.m-t-0");
    if (pSmall && pSmall.textContent.includes("IN ALL EXAMS")) {
        pSmall.textContent = "في جميع الاختبارات";
        pSmall.style.direction = "rtl";
        pSmall.style.textAlign = "right";
        pSmall.style.fontSize = "9px"; // حافظ على الحجم الأصلي
    }

    // تعديل عنوان النسبة Overall
    const pTitle = col.querySelector("p.title3");
    if (pTitle && pTitle.textContent.includes("Overall")) {
        pTitle.textContent = "الإجمالي العام";
        pTitle.style.direction = "rtl";
        pTitle.style.textAlign = "center"; // ممكن يكون في الوسط بدل اليمين
        pTitle.style.fontWeight = "bold";
    }
});




// كل العناصر اللي فيها الكلاسات للـ UNPAID
document.querySelectorAll(".bg-gradient-red.m-white.badge.m-r-10.f-10.f-right").forEach(span => {
    span.innerHTML = `
        <i class="fa fa-times animate-x" style="color:white; margin-left:5px;"></i>
        <span style="font-weight:bold; padding:2px 4px; font-size:12px;">غير مدفوع</span>
    `;
});

// إضافة CSS للحركة
const style1 = document.createElement('style');
style1.innerHTML = `
@keyframes bounceX {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-3px); }
}
.animate-x {
  display: inline-block;
  animation: bounceX 1s infinite;
}
`;
document.head.appendChild(style1);

document.querySelectorAll(".bg-c-yellow.m-white.badge.f-10.f-right.m-r-10").forEach(span => {
    span.innerHTML = `<span style="font-weight:bold; padding:2px 4px; font-size:12px;">مدفوع جزئياً</span>`;
});
// استهداف كل العناصر اللي فيها أيقونة صح أو نص PAID
document.querySelectorAll(".fa-check").forEach(icon => {
    let target = icon.parentElement; // العنصر الأب اللي فيه النص
    if (target.textContent.includes("PAID")) {
        target.innerHTML = `
            <i class="fa fa-check animate-check" style="color:white; margin-right:5px; font-size:12px;"></i>
            <span style="font-weight:bold; font-size:12px;" >مدفوع</span>
        `;
    }
});

// إضافة CSS للحركة
const style = document.createElement('style');
style.innerHTML = `
@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-3px); }
}
.animate-check {
  display: inline-block;
  animation: bounce 1s infinite;
}
`;
document.head.appendChild(style);





   











document.querySelectorAll("strong").forEach(strong => {
    let symbol = strong.querySelector("#symbol");
    if (symbol) {
        // شيل الرمز القديم
        symbol.remove();

        // عدل النص الأساسي بحيث يبقى الرقم الأول وبعده EG
        let textNodes = [...strong.childNodes].filter(node => node.nodeType === 3 && node.textContent.trim());
        if (textNodes.length > 0) {
            let number = textNodes[0].textContent.trim();
            textNodes[0].textContent = number + " EG";
        }
    }
document.querySelectorAll("#fd").forEach(div => {
    // الاتجاه العام
    div.style.direction = "rtl";
    div.style.textAlign = "right";

    // 🔹 قاموس الشهور
    const monthsMap = {
        "January": "يناير",
        "February": "فبراير",
        "March": "مارس",
        "April": "أبريل",
        "May": "مايو",
        "June": "يونيو",
        "July": "يوليو",
        "August": "أغسطس",
        "September": "سبتمبر",
        "October": "أكتوبر",
        "November": "نوفمبر",
        "December": "ديسمبر"
    };

    // 🔹 ترجمات النصوص
    const textMap = {
        "Submission Date": "تاريخ الدفع",
        "Total Amount": "المبلغ الكلي",
        "Paid Amount": "المبلغ المدفوع",
        "Remaining Balance": "المتبقي"
    };

    div.querySelectorAll("span").forEach(span => {
        let text = span.textContent.trim();

        // ترجمة العناوين
        Object.keys(textMap).forEach(key => {
            if (text.includes(key)) {
                span.childNodes[0].textContent = textMap[key] + " "; 
            }
        });

        // ضبط القيمة (داخل strong)
        const strong = span.querySelector("strong");
        if (strong) {
            let value = strong.textContent.trim();

            // ترجمة الشهور
            Object.keys(monthsMap).forEach(enMonth => {
                if (value.includes(enMonth)) {
                    value = value.replace(enMonth, monthsMap[enMonth]);
                }
            });

            // تعديل العملة
            if (value.includes("£")) {
                value = value.replace("£", "").trim();
                value = value + " EG";
            }

            strong.textContent = value;
            strong.style.float = "left"; // القيم للشمال
        }

        span.style.display = "block";
        span.style.overflow = "hidden";
    });
});
// قاموس الشهور


// استهداف العنصر
document.querySelectorAll("span.f-12.m-dblue").forEach(span => {
  const monthsMap = {
    "January": "يناير",
    "February": "فبراير",
    "March": "مارس",
    "April": "أبريل",
    "May": "مايو",
    "June": "يونيو",
    "July": "يوليو",
    "August": "أغسطس",
    "September": "سبتمبر",
    "October": "أكتوبر",
    "November": "نوفمبر",
    "December": "ديسمبر"
};
    let text = span.textContent.trim();

    // ترجمة النص الأساسي
    if (text.includes("Fees of")) {
        span.childNodes[0].textContent = "رسوم شهر ";
    }

    // ترجمة الشهر داخل العنصر <b>
    const b = span.querySelector("b");
    if (b) {
        let bText = b.textContent.trim();
        Object.keys(monthsMap).forEach(enMonth => {
            if (bText.includes(enMonth)) {
                bText = bText.replace(enMonth, monthsMap[enMonth]);
            }
        });
        b.textContent = bText;
    }

    // تنسيق
    span.style.direction = "rtl";
    span.style.textAlign = "right";
    span.style.fontWeight = "bold";
    span.style.fontSize = "14px"; // تكبير الخط قليلاً
});




});

document.querySelectorAll('h6.w-100').forEach(h6 => {
    const strong = h6.querySelector('strong.gradient-blue.f-16');
    if (strong && strong.textContent.trim() === "Examination Report") {
        // ضبط الـ h6 ليصبح flex
        h6.style.display = "flex";
        h6.style.flexDirection = "row-reverse"; // من اليمين لليسار
        h6.style.alignItems = "center"; // لموازنة الرقم والنص

        // الرقم في الـ div
        const numberDiv = h6.querySelector('div.bg-gradient-blue');
        if (numberDiv) {
            numberDiv.style.marginLeft = "5px"; // مسافة بسيطة بين الرقم والنص
        }

        // النص
        strong.textContent = "تقرير الامتحان و المشاريع";
        strong.style.fontSize = "20px";
        strong.style.fontWeight = "900";
        strong.style.direction = "rtl";
        strong.style.textAlign = "right";
    }
});
document.querySelectorAll('h6.w-100').forEach(h6 => {
    const strong = h6.querySelector('strong.gradient-blue.f-16');

    if (strong) {
        // تحديد نوع التقرير وترجمته
        if (strong.textContent.trim() === "Examination Report") {
            strong.textContent = "تقرير الامتحانات";
        } else if (strong.textContent.trim() === "Fee Report") {
            strong.textContent = "تقرير الرسوم";
        }

        // ضبط الـ h6 ليصبح flex
        h6.style.display = "flex";
        h6.style.flexDirection = "row-reverse"; // من اليمين لليسار
        h6.style.alignItems = "center"; // لموازنة الرقم والنص

        // الرقم في الـ div
        const numberDiv = h6.querySelector('div.bg-gradient-blue');
        if (numberDiv) {
            numberDiv.style.marginLeft = "5px"; // مسافة بسيطة بين الرقم والنص
        }

        // النص
        strong.style.fontSize = "20px";
        strong.style.fontWeight = "900";
        strong.style.direction = "rtl";
        strong.style.textAlign = "right";
    }
});

// نختار الصورة الأصلية داخل الـ div
window.addEventListener('load', () => {
    // إضافة تأخير بسيط للتأكد أن كل العناصر ظهرت والستارة اختفت
    setTimeout(() => {

        // تعديل عنوان H5
const header = document.querySelector('.col-8 h5');
if (header) {
    header.style.setProperty('color', 'gold', 'important'); // إجبار اللون الذهبي
    header.style.fontSize = '28px';         // حجم أكبر
    header.style.fontWeight = '900';        // ثقيل
    header.style.textAlign = 'center';      // مركزي
    // توهج ذهبي للنص
    header.style.textShadow = `
        0 0 5px gold,
        0 0 10px gold,
        0 0 15px gold,
        0 0 20px gold
    `;
}


        // تعديل خلفية الجزء كله
        const chatHistory = document.querySelector('.chat-history');
        if (chatHistory) {
            chatHistory.style.backgroundColor = 'black';
            chatHistory.style.color = 'white';
            chatHistory.style.padding = '20px 0';
        }

        // استبدال الصورة ووضع الرابط حولها
        const chatImage = document.querySelector('.col-8 img.img-fluid');
        if (chatImage) {
            chatImage.src = 'https://i.ibb.co/d0xx12S7/1756641809-1-1.png';
            chatImage.style.display = 'block';
            chatImage.style.margin = '0 auto';
            chatImage.style.width = 'auto';
            chatImage.style.maxWidth = '100%';
        }
        const paragraph = document.querySelector('.col-8 p.text-center.text-secondary');
        if (paragraph) {
            paragraph.innerHTML = `
                Effortless communication at your fingertips! 
                <strong class="f-w-600">Engineer’s Academy built-in chatting</strong> system lets Academy admins, Engineer Academy, and staff collaborate instantly.
            `;
            // اللون الذهبي للنص
            paragraph.style.setProperty('color', 'gold', 'important');
            paragraph.querySelectorAll('*').forEach(el => {
                el.style.setProperty('color', 'gold', 'important');
            });
        }
const newChatBtn = document.getElementById('newChat');

if (newChatBtn) {
    // اللون والخلفية تتناسب مع اللوجو
    newChatBtn.style.background = '#FFD700'; // ذهبي متوافق مع اللوجو
    newChatBtn.style.color = '#000';         // نص أسود واضح على الذهبي
    newChatBtn.style.borderRadius = '25px';  // حواف مستديرة
    newChatBtn.style.border = '2px solid #B8860B'; // حد ذهبي داكن
    newChatBtn.style.padding = '6px 15px';   // padding مناسب للعرض
    newChatBtn.style.fontWeight = '700';     // خط سميك
    newChatBtn.style.fontSize = '14px';      // حجم خط مناسب
    newChatBtn.style.cursor = 'pointer';     // شكل المؤشر عند المرور
    newChatBtn.style.transition = 'all 0.3s ease'; // تأثير سلس عند hover
    newChatBtn.innerHTML = '<i class="fa-solid fa-message-plus"></i> دردشة جديدة';

    // تأثير عند المرور بالماوس
    newChatBtn.addEventListener('mouseenter', () => {
        newChatBtn.style.background = '#FFC107'; // ذهبي فاتح عند hover
        newChatBtn.style.color = '#000';
    });
    newChatBtn.addEventListener('mouseleave', () => {
        newChatBtn.style.background = '#FFD700';
        newChatBtn.style.color = '#000';
    });
}


    }, 500); // نصف ثانية تأخير بعد تحميل الصفحة
});








function translateAndStyleFormFullGoldDark() {
    const form = document.getElementById('myform');
    if (!form) return false;

    // 1️⃣ Container الخلفية سوداء
    const formContainer = form.closest('.col-8');
    if (formContainer) {
        formContainer.style.background = '#000';
        formContainer.style.boxShadow = '0 0 5px 0 gray';
        formContainer.style.color = 'gold';
        formContainer.style.padding = '20px';
        formContainer.style.borderRadius = '15px';
    }

    // 2️⃣ عنوان الفورم
    const formHeader = form.querySelector('h5');
    if (formHeader && !formHeader.dataset.translated) {
        formHeader.innerHTML = `
            <i class="fa-solid fa-messages" style="color:#ccc;"></i><br>
            بدء دردشة جديدة
            <br>
            <div style="width:20px;height:7px;border-radius:10px;display:inline-block;background:gold;"></div> 
            <span class="f-12" style="display:inline-block;font-weight:700;color:gold;">مطلوب*</span>
            <div style="width:20px;height:7px;border-radius:10px;display:inline-block;background:#555;margin-left:10px;"></div> 
            <span class="f-12" style="display:inline-block;font-weight:700;color:#ccc;">اختياري</span>
        `;
        formHeader.style.color = 'gold';
        formHeader.style.fontSize = '26px';
        formHeader.style.fontWeight = '900';
        formHeader.style.textAlign = 'center';
        formHeader.style.textShadow = '0 0 5px gold, 0 0 10px gold';
        formHeader.dataset.translated = 'true';
    }

    // 3️⃣ Labels مترجمة بالعربي وألوان ذهبية أو داكنة
    form.querySelectorAll('.m-label').forEach(label => {
        const text = label.textContent.trim();
        if (text === 'Send message to*') label.textContent = 'إرسال رسالة إلى*';
        if (text === 'Student*') label.textContent = 'طالب*';
        if (text === 'Employee*') label.textContent = 'موظف*';

        // الخلفية الافتراضية لكل Labels
        if (label.textContent.trim() !== 'إرسال رسالة إلى*') {
            label.style.background = '#111';
            label.style.color = 'gold';
        }

        label.style.fontWeight = '700';
        label.style.padding = '5px 10px';
        label.style.borderRadius = '8px';
        label.style.textAlign = 'center';
        label.style.transition = 'all 0.3s ease';
        label.addEventListener('mouseenter', () => {
            if(label.textContent.trim() !== 'إرسال رسالة إلى*') label.style.background = '#222';
        });
        label.addEventListener('mouseleave', () => {
            if(label.textContent.trim() !== 'إرسال رسالة إلى*') label.style.background = '#111';
        });
    });

    // 4️⃣ Label وSelect "إرسال رسالة إلى*" ذهبية ومتفاعلة
    const sendToLabel = Array.from(form.querySelectorAll('.m-label'))
        .find(label => label.textContent.trim() === 'إرسال رسالة إلى*');
    if (sendToLabel) {
        sendToLabel.style.background = 'gold';
        sendToLabel.style.color = '#000';
        sendToLabel.addEventListener('mouseenter', () => sendToLabel.style.background = '#f0e68c');
        sendToLabel.addEventListener('mouseleave', () => sendToLabel.style.background = 'gold');
    }

    const typeSelect = form.querySelector('#type');
    if (typeSelect) {
        typeSelect.options[0].text = 'مدير الأكادميه';
        typeSelect.options[1].text = 'موظف محدد';
        typeSelect.options[2].text = 'زميل دراسة';

        typeSelect.style.background = 'gold';
        typeSelect.style.color = '#000';
        typeSelect.style.border = '2px solid #b38f00';
        typeSelect.style.borderRadius = '10px';
        typeSelect.style.transition = 'all 0.3s ease';
        typeSelect.addEventListener('mouseenter', () => typeSelect.style.background = '#f0e68c');
        typeSelect.addEventListener('mouseleave', () => typeSelect.style.background = 'gold');
    }

    // 5️⃣ Inputs و Textarea
    const inputs = form.querySelectorAll('input.m-field, textarea#textarea');
    inputs.forEach(input => {
        input.style.border = '2px solid gold';
        input.style.borderRadius = '15px';
        input.style.padding = '6px 10px';
        input.style.background = '#111';
        input.style.color = 'gold';
        input.style.fontWeight = '500';
        input.style.transition = 'all 0.3s ease';
        input.addEventListener('focus', () => input.style.boxShadow = '0 0 10px gold');
        input.addEventListener('blur', () => input.style.boxShadow = 'none');
    });

    // 6️⃣ Placeholders بالعربي
    const studentInput = form.querySelector('input[name="xstdid"]');
    if (studentInput) studentInput.placeholder = 'ابحث عن طالب';
    const employeeInput = form.querySelector('input[name="xempid"]');
    if (employeeInput) employeeInput.placeholder = 'ابحث عن موظف';
    const messageTextarea = form.querySelector('#textarea');
    if (messageTextarea) messageTextarea.placeholder = 'اكتب رسالتك هنا...';

    // 7️⃣ Character count
    const charCount = form.querySelector('p.text-dark');
    if (charCount) {
        charCount.textContent = '244 حرف';
        charCount.style.color = 'gold';
    }

    // 8️⃣ زرار رفع الملف
    const uploadBtn = form.querySelector('.upload-btn-wrapper .btn1');
    if (uploadBtn) {
        uploadBtn.innerHTML = '<i class="fa-solid fa-paperclip"></i> إرفاق ملف';
        uploadBtn.style.background = '#111';
        uploadBtn.style.color = 'gold';
        uploadBtn.style.borderRadius = '15px';
        uploadBtn.style.padding = '6px 12px';
        uploadBtn.style.cursor = 'pointer';
        uploadBtn.style.transition = 'all 0.3s ease';
        uploadBtn.addEventListener('mouseenter', () => uploadBtn.style.background = '#222');
        uploadBtn.addEventListener('mouseleave', () => uploadBtn.style.background = '#111');
    }
    

    // 9️⃣ زرار الإرسال
    const submitBtn = form.querySelector('#submitBtn');
    if (submitBtn) {
        submitBtn.innerHTML = '<i class="fa-light fa-message-plus"></i> إرسال الرسالة';
        submitBtn.style.background = '#111';
        submitBtn.style.color = 'gold';
        submitBtn.style.borderRadius = '25px';
        submitBtn.style.padding = '8px 20px';
        submitBtn.style.fontWeight = '700';
        submitBtn.style.cursor = 'pointer';
        submitBtn.style.transition = 'all 0.3s ease';
        submitBtn.addEventListener('mouseenter', () => submitBtn.style.background = '#222');
        submitBtn.addEventListener('mouseleave', () => submitBtn.style.background = '#111');
    }
    const label4 = document.querySelector('.m-label.bg-gradient-blue.m-white');
if (label4 && label4.textContent.trim() === 'إرسال رسالة إلى*') {
    label4.style.setProperty('background', 'gold', 'important'); // اجبار الخلفية ذهبية
    label4.style.setProperty('color', '#000', 'important');      // النص أسود
    label4.style.fontWeight = '700';
    label4.style.padding = '5px 12px';
    label4.style.borderRadius = '8px';
    label4.style.transition = 'all 0.3s ease';
    
    // تأثير عند المرور بالماوس
    label4.addEventListener('mouseenter', () => label4.style.setProperty('background', '#f0e68c', 'important'));
    label4.addEventListener('mouseleave', () => label4.style.setProperty('background', 'gold', 'important'));
}

    

    return true;
}

// تكرار المحاولة لحد ما الفورم يظهر
const interval = setInterval(() => {
    if (translateAndStyleFormFullGoldDark()) clearInterval(interval);
}, 200);

document.querySelectorAll("div.m-round table td").forEach(td => {
    let text = td.textContent.trim();

    
    if (text === "Content Writing") {
        td.innerHTML = "<b style='font-weight:600;'>Practical</b>";
    }
    if (text === "Creativity") {
        td.innerHTML = "<b style='font-weight:600;'>Creativity</b>";
    }
    if (text === "Religious Norms") {
        td.innerHTML = "<b style='font-weight:600;'>Exercise 1</b>";
    }
    if (text === "Dancing") {
        td.innerHTML = "<b style='font-weight:600;'>Exercise 2</b>";
    }
    if (text === "Music") {
        td.innerHTML = "<b style='font-weight:600;'>Exercise 3</b>";
    }
    if (text === "Indoor Games") {
        td.innerHTML = "<b style='font-weight:600;'>Behaviour 1</b>";
    }
    if (text === "Outdoor Games") {
        td.innerHTML = "<b style='font-weight:600;'>Behaviour 2</b>";
    }
    if (text === "Excercise") {
        td.innerHTML = "<b style='font-weight:600;'>Home Work</b>";
    }
    if (text === "Confidence") {
        td.innerHTML = "<b style='font-weight:600;'>Confidence</b>";
    }

});

// 🎯 ترجمة عنوان الكارت (دهبي فاتح + خط أكبر)
document.querySelectorAll("div.m-round h6").forEach(h6 => {
    if (h6.textContent.trim() === "ADMISSION CONFIRMATION") {
        h6.innerHTML = '<span style="font-weight:700;color:#FFD700;font-size:16px;">تأكيد القبول</span>';
    }
});
document.querySelectorAll("div.m-round h6").forEach(h6 => {
    if (h6.textContent.trim() === "ADMISSION CONFIRMATION") {
        h6.innerHTML = `
            <span style="
                font-weight: 900 !important;
                color: #FFD700 !important;
                font-size: 22px !important;
                text-shadow: 0 0 8px #FFD700, 0 0 15px #FFC107, 0 0 25px #FFEA00 !important;
                display: inline-block;
                padding: 5px 10px;
            ">
                تأكيد القبول
            </span>
        `;
    }
});




// 🎯 ترجمة محتويات الجدول (بالعربي، بنفس لون الموقع الأصلي)
document.querySelectorAll("div.m-round table td").forEach(td => {
    let text = td.textContent.trim();

    if (text === "Registration/ID") {
        td.innerHTML = "<b style='font-weight:600;'>رقم التسجيل / الهوية</b>";
    }
    if (text === "Class") {
        td.innerHTML = "<b style='font-weight:600;'>الفصل</b>";
    }
    if (text === "Admission Date") {
        td.innerHTML = "<b style='font-weight:600;'>تاريخ القبول</b>";
    }
    if (text === "Account Status") {
        td.innerHTML = "<b style='font-weight:600;'>حالة الحساب</b>";
    }
    if (text === "Username") {
        td.innerHTML = "<b style='font-weight:600;'>اسم المستخدم</b>";
    }
    if (text === "Password") {
        td.innerHTML = "<b style='font-weight:600;'>كلمة المرور</b>";
    }
});
document.querySelectorAll("div.m-round button").forEach(btn => {
    if (btn.textContent.includes("Print Admission Letter")) {
        btn.innerHTML = '<i class="ti-printer"></i> <span style="font-size:14px;font-weight:600;">طباعة خطاب القبول</span>';

        // نشيل الكلاسات القديمة اللي بتتحكم في اللون
        btn.classList.remove("bg-m-orange", "m-white");

        // ندي لون دهبي + خط أسود
        btn.style.setProperty("background-color", "#FFD700", "important");
        btn.style.setProperty("color", "black", "important");
        btn.style.border = "none";
        btn.style.fontWeight = "600";
        btn.style.fontSize = "14px";
        btn.style.borderRadius = "15px";
        btn.style.transition = "all 0.3s ease"; 
        btn.style.boxShadow = "0 0 5px rgba(255, 215, 0, 0.6)";

        // ✨ إشعاع عند hover
        btn.addEventListener("mouseenter", () => {
            btn.style.boxShadow = "0 0 20px rgba(255, 215, 0, 1), 0 0 40px rgba(255, 215, 0, 0.8)";
        });
        btn.addEventListener("mouseleave", () => {
            btn.style.boxShadow = "0 0 5px rgba(255, 215, 0, 0.6)";
        });
    }
});
// 🔹 ترجمة النصوص (td, span)


// 🔹 تغيير عنوان "تأكيد القبول"
document.querySelectorAll("h6").forEach(h6 => {
    if (h6.textContent.includes("ADMISSION CONFIRMATION")) {
        h6.innerHTML = '<b style="color:#FFD700;font-size:16px;">تأكيد القبول</b>';
    }
});

// 🔹 زر الطباعة بالعربي + دهبي + شعاع عند المرور
let existingBtn = document.querySelector("#btn");
    if (!existingBtn) {
        // إنشاء الزر
        let newBtn = document.createElement("button");
        newBtn.id = "btn";
        newBtn.textContent = "طباعة خطاب القبول"; // النص بالعربي
        newBtn.style.backgroundColor = "#FFD700"; // دهبي فاتح
        newBtn.style.color = "#000"; // نص أسود
        newBtn.style.border = "2px solid #FFA500"; 
        newBtn.style.borderRadius = "15px";
        newBtn.style.padding = "10px 20px";
        newBtn.style.fontSize = "16px";
        newBtn.style.fontWeight = "700";
        newBtn.style.cursor = "pointer";
        newBtn.style.zIndex = "999";
        newBtn.style.position = "relative";

        // تأثير شعاع عند المرور
        newBtn.onmouseover = () => newBtn.style.boxShadow = "0 0 20px #FFD700";
        newBtn.onmouseout = () => newBtn.style.boxShadow = "none";

        // إضافة وظيفة طباعة (يمكن تعديلها)
        newBtn.onclick = () => {
            window.print();
        };

        // إضافة الزر في نهاية body (يمكن تغييره حسب المكان)
        document.body.appendChild(newBtn);
    }

let table = document.querySelector(".table-centered");

if (table) {
    // حذف الصفوف 5،6،7،9
    table.querySelectorAll("tr").forEach(row => {
        let tdText = row.querySelector("td:nth-child(2)")?.textContent.trim();
        if (
            tdText === "TRANSPORT" ||  // رقم 5
            tdText === "BOOKS" ||      // رقم 6
            tdText === "UNIFORM" ||    // رقم 7
            tdText === "OTHERS"        // رقم 9
        ) {
            row.remove();
        }

        // استبدال ART MATERIAL بـ MATERIAL
        if (tdText === "ART MATERIAL") {
            row.querySelector("td:nth-child(2)").textContent = "MATERIAL";
        }
    });

    // إعادة ترقيم العمود الأول
    let rows = table.querySelectorAll("tr");
    let count = 1;
    rows.forEach((row, index) => {
        if (index === 0) return; // تجاهل صف الرأس
        let firstTd = row.querySelector("td:first-child");
        if (firstTd) {
            firstTd.textContent = count;
            count++;
        }
    });
}
const settingsLi = document.getElementById("settings");
if (settingsLi) {
    settingsLi.remove();
}

const accountLink = document.querySelector('a[href="account.php"]');
if (accountLink) {
    accountLink.remove();
}



}
if (window.location.href.includes("EmployeePortal")) {
window.addEventListener('load', () => {
    setTimeout(() => {

        // تعديل عنوان H5
        const header = document.querySelector('.col-8 h5');
        if (header) {
            header.style.setProperty('color', 'gold', 'important');
            header.style.fontSize = '28px';
            header.style.fontWeight = '900';
            header.style.textAlign = 'center';
            header.style.textShadow = `
                0 0 5px gold,
                0 0 10px gold,
                0 0 15px gold,
                0 0 20px gold
            `;
        }

        // تعديل خلفية الجزء كله
        const chatHistory = document.querySelector('.chat-history');
        if (chatHistory) {
            chatHistory.style.backgroundColor = 'black';
            chatHistory.style.color = 'white';
            chatHistory.style.padding = '20px 0';
        }

        // استبدال الصورة ووضع الرابط حولها
        const chatImage = document.querySelector('.col-8 img.img-fluid');
        if (chatImage) {
            chatImage.src = 'https://i.ibb.co/d0xx12S7/1756641809-1-1.png';
            chatImage.style.display = 'block';
            chatImage.style.margin = '0 auto';
            chatImage.style.width = 'auto';
            chatImage.style.maxWidth = '100%';
        }

        const paragraph = document.querySelector('.col-8 p.text-center.text-secondary');
        if (paragraph) {
            paragraph.style.setProperty('color', 'gold', 'important');
            paragraph.querySelectorAll('*').forEach(el => {
                el.style.setProperty('color', 'gold', 'important');
            });
        }

        const newChatBtn = document.getElementById('newChat');
        if (newChatBtn) {
            newChatBtn.style.background = '#FFD700';
            newChatBtn.style.color = '#000';
            newChatBtn.style.borderRadius = '25px';
            newChatBtn.style.border = '2px solid #B8860B';
            newChatBtn.style.padding = '6px 15px';
            newChatBtn.style.fontWeight = '700';
            newChatBtn.style.fontSize = '14px';
            newChatBtn.style.cursor = 'pointer';
            newChatBtn.style.transition = 'all 0.3s ease';
            newChatBtn.addEventListener('mouseenter', () => {
                newChatBtn.style.background = '#FFC107';
                newChatBtn.style.color = '#000';
            });
            newChatBtn.addEventListener('mouseleave', () => {
                newChatBtn.style.background = '#FFD700';
                newChatBtn.style.color = '#000';
            });
        }

    }, 500);
});

const interval = setInterval(() => {
    if (styleFormFullGoldDark()) clearInterval(interval);
}, 200);



  
    // استهداف جدول الموظفين فقط
    let table = document.querySelector(".table-centered.table-bordered.table-striped");

    if (table) {
        // حذف الصفوف 5،6،7،9
        table.querySelectorAll("tr").forEach(row => {
            let tdText = row.querySelector("td:nth-child(2)")?.textContent.trim();
            if (
                tdText === "TRANSPORT" ||  // رقم 5
                tdText === "BOOKS" ||      // رقم 6
                tdText === "UNIFORM"    // رقم 7
            ) {
                row.remove();
            }
       
        });

        // إعادة ترقيم العمود الأول
        let rows = table.querySelectorAll("tr");
        let count = 1;
        rows.forEach((row, index) => {
            if (index === 0) return; // تجاهل صف الرأس
            let firstTd = row.querySelector("td:first-child");
            if (firstTd) {
                firstTd.textContent = count;
                count++;
            }
        });
    }
// استهداف الجدول
// استهداف جدول الرسوم
let tabel1 = document.querySelector(".table-striped.m-t-20.text-secondary");

if (tabel1) {
    tabel1.querySelectorAll("tr").forEach(row => {
        let td2 = row.querySelector("td:nth-child(2)");
        if (!td2) return;

        let tdText = td2.textContent.trim();

        // حذف الصفوف المطلوبة باستخدام includes
        if (
            tdText.includes("TRANSPORT") ||
            tdText.includes("BOOKS") ||
            tdText.includes("UNIFORM") 
        ) {
            row.remove();
        }

    
    });

    // إعادة ترقيم العمود الأول
    let rows = tabel1.querySelectorAll("tr");
    let count = 1;
    rows.forEach((row, index) => {
        if (index === 0) return; // تجاهل رأس الجدول
        let firstTd = row.querySelector("td:first-child");
        if (firstTd) firstTd.textContent = count++;
    });
}
// استهداف الحقل
let absenceInput = document.querySelector('input[name="amt8"]'); // ده موجود تحت خانة معينة

if (absenceInput) {
    absenceInput.removeAttribute("readonly"); // إزالة readonly لتفعيله
    absenceInput.value = "0"; // تقدر تغير القيمة الافتراضية لو حبيت
}
const deleteFeeLi = document.getElementById("deletefee");
if (deleteFeeLi) {
    deleteFeeLi.remove();
}

const settingsLi = document.getElementById("settings");
if (settingsLi) {
    settingsLi.remove();

  }
  const accountLink = document.querySelector('a[href="account.php"]');
if (accountLink) {
    accountLink.remove();
}
let othersInput = document.querySelector('input[name="amt9"]'); // عنصر "OTHERS"

if (othersInput) {
    othersInput.removeAttribute("readonly"); // إزالة readonly لتفعيله
    othersInput.value = "0"; // قيمة افتراضية
}



    
}

















});