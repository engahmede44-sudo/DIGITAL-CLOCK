// دالة بتجيب الوقت الحالي وتحدث الساعة
function updateClock() {
  const now = new Date();

  // الساعة بصيغة 12
  let hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const ampm = hours >= 12 ? 'PM' : 'AM';

  // تحويل من 24 لـ 12
  hours = hours % 12;
  hours = hours ? hours : 12; // لو الساعة 0 تبقى 12

  // إضافة صفر قدام الأرقام الأقل من 10
  const hh = String(hours).padStart(2, '0');
  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');

  // تحديث العناصر في الصفحة
  document.getElementById('hours').textContent   = hh;
  document.getElementById('minutes').textContent = mm;
  document.getElementById('seconds').textContent = ss;
  document.getElementById('ampm').textContent    = ampm;

  // تحديث التاريخ
  const days   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const months = ['January','February','March','April','May','June',
                  'July','August','September','October','November','December'];

  const dayName   = days[now.getDay()];
  const monthName = months[now.getMonth()];
  const date      = String(now.getDate()).padStart(2, '0');
  const year      = now.getFullYear();

  document.getElementById('date').textContent = `${dayName}, ${monthName} ${date} ${year}`;
}

// تشغيل فوراً عند فتح الصفحة
updateClock();

// تحديث كل ثانية
setInterval(updateClock, 1000);
