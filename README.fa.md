<div align="center">
  <img src=".github/readme/banner.png" alt="System Design" width="100%">
</div>

<p align="center"><a href="README.md">English</a> · <a href="https://ardavanshamroshan.github.io/system-design/fa/">دورهٔ فارسی</a> · <a href="https://ardavanshamroshan.github.io/system-design/fa/labs/notification">راهنمای تمرین</a></p>

<h1 dir="rtl" lang="fa">طراحی سیستم</h1>

<p dir="rtl" lang="fa">در این مجموعه تصمیم‌های معماری را با مثال بررسی می‌کنیم. از مرز سرویس‌ها و تراکنش‌ها شروع کنید و ببینید ترتیب انجام دو عملیات چه اثری بر کاربر دارد. از مهندس مرتضی نگهی که بخش بزرگی از مطالب این مجموعه را آماده کرد سپاسگزارم.</p>

<h2 dir="rtl" lang="fa">یک یادآور، دو بار تحویل</h2>

<p dir="rtl" lang="fa">در این تمرین، پردازشگر تأیید ارسال را می‌گیرد اما پیش از ثبت موفقیت متوقف می‌شود. پس از اجرای دوباره، شناسهٔ پیام‌ها را مقایسه کنید. اگر اول موفقیت را ثبت کنیم و پیش از ارسال متوقف شویم، چه اتفاقی می‌افتد؟</p>

<p dir="rtl" lang="fa">برای اجرای ۹ آزمون در ریشهٔ مخزن به پایتون ۳٫۱۰ یا جدیدتر نیاز دارید. این تمرین با SQLite اجرا می‌شود و پیام واقعی نمی‌فرستد.</p>

```bash
python3 -m unittest discover -s examples/notification-core -v
```
