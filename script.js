// --- Data & Translations ---
const translations = {
    ar: {
        headline: "احصل على خدمات احترافية لتقنية المعلومات والبرمجة!",
        subheadline: "أحدث التقنيات وأفضل معايير الجودة لتنمية أعمالك وتطويرها.",
        orderNow: "اطلب الآن",
        ourServices: "خدماتنا",
        servicesDesc: "استكشف مجموعة الخدمات التي نقدمها بأعلى جودة وسرعة.",
        happyClients: "عميل سعيد",
        completedProjects: "طلب منجز",
        rating: "تقييم ممتاز",
        clientsFeedback: "آراء العملاء",
        review1: '"خدمة احترافية جداً، وتصميم الموقع كان أفضل مما توقعت. شكراً فريق YST."',
        client1: "- أحمد خالد",
        review2: '"سرعة في التنفيذ وجودة عالية في العمل، التطبيق كان رائع ومميز."',
        client2: "- سارة محمد",
        review3: '"تصميم الكروت ذو طابع فخم جداً، انصح بالتعامل معهم."',
        client3: "- شركة النخبة",
        selectService: "اختر الخدمة",
        selectServiceDesc: "اختر نوع الخدمة التي ترغب بطلبها",
        back: "رجوع",
        serviceOptions: "تفاصيل الخدمة",
        preview: "معاينة الطلب",
        serviceType: "الخدمة:",
        selectedOption: "الخيار:",
        deliveryTime: "المدة:",
        continue: "متابعة",
        customerInfo: "معلوماتك",
        customerInfoDesc: "يرجى تعبئة البيانات لإرسال الطلب",
        fullName: "الاسم الكامل",
        phone: "رقم الهاتف",
        email: "البريد الإلكتروني (اختياري)",
        notes: "ملاحظات إضافية (اختياري)",
        securityText: "بياناتك آمنة بالكامل ولن يتم مشاركتها مع أي طرف ثالث.",
        sendOrder: "إرسال الطلب عبر واتساب",
        successTitle: "تم إرسال طلبك بنجاح!",
        successMsg: "سنتواصل معك خلال 24 ساعة.",
        close: "إغلاق"
    },
    en: {
        headline: "Get Professional IT & Programming Services!",
        subheadline: "Latest technologies and highest quality standards to grow your business.",
        orderNow: "Order Now",
        ourServices: "Our Services",
        servicesDesc: "Explore the range of services we provide with the highest quality and speed.",
        happyClients: "Happy Client",
        completedProjects: "Completed Order",
        rating: "Excellent Rating",
        clientsFeedback: "Clients Feedback",
        review1: '"Very professional service, website design was better than expected. Thanks YST team."',
        client1: "- Ahmed Khaled",
        review2: '"Speed in execution and high quality work, the application is wonderful."',
        client2: "- Sarah Ali",
        review3: '"Business cards design is very luxurious, highly recommended."',
        client3: "- Elite Co.",
        selectService: "Select Service",
        selectServiceDesc: "Choose the type of service you want to order",
        back: "Back",
        serviceOptions: "Service Details",
        preview: "Order Preview",
        serviceType: "Service:",
        selectedOption: "Option:",
        deliveryTime: "Time:",
        continue: "Continue",
        customerInfo: "Your Info",
        customerInfoDesc: "Please fill in the data to send your order",
        fullName: "Full Name",
        phone: "Phone Number",
        email: "Email (Optional)",
        notes: "Additional Notes (Optional)",
        securityText: "Your data is completely safe and will not be shared with any third party.",
        sendOrder: "Send Order via WhatsApp",
        successTitle: "Your order has been sent successfully!",
        successMsg: "We will contact you within 24 hours.",
        close: "Close"
    }
};

const servicesData = [
    {
        id: 'web',
        icon: 'fa-laptop-code',
        image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=500&auto=format&fit=crop&q=80',
        ar: { name: 'تصميم مواقع', time: '48 ساعة', options: ['موقع بسيط', 'موقع تفاعلي', 'موقع متكامل'] },
        en: { name: 'Web Design', time: '48 Hours', options: ['Simple Site', 'Interactive Site', 'Full Site'] }
    },
    {
        id: 'app',
        icon: 'fa-mobile-screen',
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&auto=format&fit=crop&q=80',
        ar: { name: 'إنشاء تطبيقات', time: '72 ساعة', options: ['تطبيق كامل', 'تطبيق ويب', 'واجهة فقط'] },
        en: { name: 'App Creation', time: '72 Hours', options: ['Full App', 'Web App', 'UI Only'] }
    },
    {
        id: 'cards',
        icon: 'fa-id-card',
        image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=500&auto=format&fit=crop&q=80',
        ar: { name: 'كروت عمل', time: '12 ساعة', options: ['مودرن', 'كلاسيكي', 'تصميم مخصص'] },
        en: { name: 'Business Cards', time: '12 Hours', options: ['Modern', 'Classic', 'Custom Design'] }
    },
    {
        id: 'qr',
        icon: 'fa-qrcode',
        image: 'https://images.unsplash.com/photo-1595054225547-526b701297d2?w=500&auto=format&fit=crop&q=80',
        ar: { name: 'رموز QR', time: '1 ساعة', options: ['رابط', 'بيانات'] },
        en: { name: 'QR Codes', time: '1 Hour', options: ['Link', 'Data'] }
    },
    {
        id: 'system',
        icon: 'fa-network-wired',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&auto=format&fit=crop&q=80',
        ar: { name: 'إنشاء منظومات', time: 'حسب المشروع', options: ['1-5 مستخدمين', '6-20 مستخدم', 'غير محدود'] },
        en: { name: 'Systems', time: 'Custom', options: ['1-5 Users', '6-20 Users', 'Unlimited'] }
    },
    {
        id: 'survey',
        icon: 'fa-square-poll-vertical',
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&auto=format&fit=crop&q=80',
        ar: { name: 'استبيانات احترافية', time: 'حسب الأسئلة', options: ['بسيط', 'متقدم', 'تحليل دراسة'] },
        en: { name: 'Pro Surveys', time: 'Custom', options: ['Simple', 'Advanced', 'Study Analysis'] }
    }
];

// --- Global State ---
let currentLang = 'ar';
let selectedServiceObj = null;
let selectedOptionText = '';

// --- Elements ---
const langToggleBtn = document.getElementById('langToggle');
const htmlEl = document.documentElement;

const orderOverlay = document.getElementById('orderOverlay');
const openModalBtn = document.getElementById('openOrderModal');
const closeModalBtn = document.getElementById('closeModalBtn');

const step1 = document.getElementById('step1');
const step2 = document.getElementById('step2');
const step3 = document.getElementById('step3');
const stepSuccess = document.getElementById('stepSuccess');

const backToStep1 = document.getElementById('backToStep1');
const backToStep2 = document.getElementById('backToStep2');
const goToStep3 = document.getElementById('goToStep3');
const closeSuccessBtn = document.getElementById('closeSuccessBtn');

const modalServicesGrid = document.getElementById('modalServicesGrid');
const optionsFormContainer = document.getElementById('optionsFormContainer');
const selectedServiceImg = document.getElementById('selectedServiceImg');

const previewServiceName = document.getElementById('previewServiceName');
const previewOption = document.getElementById('previewOption');
const previewTime = document.getElementById('previewTime');

const orderForm = document.getElementById('orderForm');

// --- Initialization ---
function init() {
    renderMainShowcase();
    renderModalServices();
    updateText();
    initCounters();
    initObservers();
}

// --- Language Management ---
langToggleBtn.addEventListener('click', () => {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    htmlEl.lang = currentLang;
    htmlEl.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    langToggleBtn.querySelector('.lang-text').textContent = currentLang === 'ar' ? 'EN' : 'AR';

    updateText();
    renderMainShowcase();
    renderModalServices();
    if (selectedServiceObj) {
        updateOptionsView();
        updatePreview();
    }
});

function updateText() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        } else if (el.placeholder && translations[currentLang][key]) {
            el.placeholder = translations[currentLang][key];
        }
    });
}

// --- Render Services ---
function renderMainShowcase() {
    const container = document.getElementById('servicesShowcase');
    container.innerHTML = '';

    servicesData.forEach(srv => {
        const data = srv[currentLang];
        const card = document.createElement('div');
        card.className = 'showcase-card';
        card.innerHTML = `
            <img src="${srv.image}" alt="${data.name}" loading="lazy">
            <h3><i class="fa-solid ${srv.icon}" style="color:var(--accent); margin-inline-end: 10px;"></i> ${data.name}</h3>
            <p class="text-muted mt-2">${currentLang === 'ar' ? 'المدة:' : 'Delivery:'} ${data.time}</p>
        `;
        card.addEventListener('click', () => {
            openModal(srv.id);
        });
        container.appendChild(card);
    });
}

function renderModalServices() {
    modalServicesGrid.innerHTML = '';
    servicesData.forEach(srv => {
        const data = srv[currentLang];
        const card = document.createElement('div');
        card.className = 'service-card';
        card.innerHTML = `
            <i class="fa-solid ${srv.icon}"></i>
            <h3>${data.name}</h3>
            <span class="delivery-time">${data.time}</span>
        `;
        card.addEventListener('click', () => {
            selectService(srv);
        });
        modalServicesGrid.appendChild(card);
    });
}

// --- Modal & Steps Logic ---
function openModal(serviceId = null) {
    orderOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    if (serviceId) {
        const srv = servicesData.find(s => s.id === serviceId);
        if (srv) {
            selectService(srv);
        }
    } else {
        showStep(step1);
    }
}

function closeModal() {
    orderOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
    setTimeout(() => {
        showStep(step1);
        orderForm.reset();
    }, 500);
}

function showStep(stepEl) {
    [step1, step2, step3, stepSuccess].forEach(el => el.classList.remove('active'));
    stepEl.classList.add('active');
}

function selectService(srv) {
    selectedServiceObj = srv;
    const data = srv[currentLang];
    selectedOptionText = data.options[0]; // default to first option

    selectedServiceImg.style.backgroundImage = `url(${srv.image})`;

    updateOptionsView();
    updatePreview();

    showStep(step2);
}

function updateOptionsView() {
    optionsFormContainer.innerHTML = '';
    const data = selectedServiceObj[currentLang];

    data.options.forEach((opt, idx) => {
        const div = document.createElement('div');
        div.className = `option-item ${opt === selectedOptionText ? 'selected' : ''}`;
        div.innerHTML = `
            <span>${opt}</span>
            <i class="fa-regular ${opt === selectedOptionText ? 'fa-circle-dot' : 'fa-circle'}" style="color: ${opt === selectedOptionText ? 'var(--accent)' : 'var(--text-secondary)'}"></i>
        `;
        div.addEventListener('click', () => {
            selectedOptionText = opt;
            updateOptionsView();
            updatePreview();
        });
        optionsFormContainer.appendChild(div);
    });
}

function updatePreview() {
    const data = selectedServiceObj[currentLang];
    previewServiceName.textContent = data.name;
    previewOption.textContent = selectedOptionText;
    previewTime.textContent = data.time;
}

// --- Event Listeners ---
openModalBtn.addEventListener('click', () => openModal());
closeModalBtn.addEventListener('click', closeModal);

backToStep1.addEventListener('click', () => showStep(step1));
backToStep2.addEventListener('click', () => showStep(step2));
goToStep3.addEventListener('click', () => showStep(step3));
closeSuccessBtn.addEventListener('click', closeModal);

// Click outside to close (Optional, handled nicely by the UI)
orderOverlay.addEventListener('click', (e) => {
    if (e.target === orderOverlay) {
        closeModal();
    }
});

// --- Form Submission (WhatsApp) ---
orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('cusName').value;
    const phone = document.getElementById('cusPhone').value;
    const email = document.getElementById('cusEmail').value;
    const notes = document.getElementById('cusNotes').value;

    const srvName = selectedServiceObj[currentLang].name;
    const srvTime = selectedServiceObj[currentLang].time;

    let msg = `*طلب جديد (YST)*\n\n`;
    msg += `👤 *الاسم:* ${name}\n`;
    msg += `📱 *رقم الهاتف:* ${phone}\n`;
    if (email) msg += `✉️ *البريد:* ${email}\n`;
    msg += `\n📦 *تفاصيل الطلب:*\n`;
    msg += `الخدمة: ${srvName}\n`;
    msg += `الخيار: ${selectedOptionText}\n`;
    msg += `مدة التسليم المتوقعة: ${srvTime}\n`;
    if (notes) msg += `\n📝 *ملاحظات:* ${notes}\n`;

    const encodedMsg = encodeURIComponent(msg);
    const whatsappUrl = `https://wa.me/218915166502?text=${encodedMsg}`;

    window.open(whatsappUrl, '_blank');

    showStep(stepSuccess);
});

// --- Scroll Animations (Intersection Observer) ---
function initObservers() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.observe-me').forEach(el => {
        observer.observe(el);
    });
}

// --- Counters Animation ---
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const endVal = parseInt(target.getAttribute('data-target'));
                animateCounter(target, endVal);
                observer.unobserve(target); // animate only once
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
}

function animateCounter(el, endVal) {
    let startVal = 0;
    const duration = 2000;
    const fps = 60;
    const totalFrames = (duration / 1000) * fps;
    const increment = endVal / totalFrames;

    const timer = setInterval(() => {
        startVal += increment;
        if (startVal >= endVal) {
            el.textContent = endVal + "+";
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(startVal);
        }
    }, 1000 / fps);
}

// Run init on load
init();
