// 1. تأثير الكتابة التلقائية (Typewriter Effect)
const text = "V Team لمساعدتك في كتابة البرومبت وتوصلك إلى ما تحتاج";
let index = 0;
const speed = 50; // سرعة الكتابة
const typewriterElement = document.getElementById("typewriter-text");

function typeWriter() {
    if (index < text.length) {
        typewriterElement.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, speed);
    }
}

// تشغيل التأثير عند تحميل DOM
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", typeWriter);
} else {
    typeWriter();
}

// 2. فلترة البرومبتات (شريط البحث)
const searchInput = document.getElementById('searchInput');
const cards = document.querySelectorAll('.prompt-card');

searchInput.addEventListener('keyup', function() {
    let filter = searchInput.value.toLowerCase().trim();
    
    cards.forEach(card => {
        let textContent = card.innerText.toLowerCase();
        if (textContent.includes(filter)) {
            card.style.display = "flex"; // إظهار الكارت
        } else {
            card.style.display = "none"; // إخفاء الكارت
        }
    });
});

// 3. وظيفة زر النسخ
function copyPrompt(elementId, btn) {
    // جلب النص من العنصر
    const textToCopy = document.getElementById(elementId).innerText;
    
    // استخدام واجهة الـ Clipboard للنسخ
    navigator.clipboard.writeText(textToCopy).then(() => {
        // تغيير نص الزر مؤقتاً للتأكيد
        const originalText = btn.innerText;
        
        btn.innerText = "تم النسخ بنجاح! ✔️";
        btn.style.backgroundColor = "#28a745"; // لون أخضر للتأكيد
        btn.style.borderColor = "#28a745";
        btn.style.color = "#fff";
        
        // إرجاع الزر لشكله الطبيعي بعد ثانيتين
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.backgroundColor = "";
            btn.style.borderColor = "";
            btn.style.color = "";
        }, 2000);
    }).catch(err => {
        console.error('فشل في النسخ: ', err);
        alert('تعذر النسخ، يرجى المحاولة مرة أخرى.');
    });
}

// 4. قائمة الموبايل
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}
