---
description: "Форма обратной связи и контакты Showtime-Bro: напишите об ошибке, идее или предложении по сайту."
hide:
  - toc
---

<section class="page-hero accent-cyan" aria-labelledby="feedback-title">
  <p class="eyebrow">На связи</p>
  <h1 id="feedback-title">Обратная связь</h1>
  <p>Нашли опечатку, ошибку или хотите предложить материал? Напишите мне — я читаю все сообщения и стараюсь отвечать быстро.</p>
  <div class="page-hero__meta">
    <span class="pill pill--accent">Отвечаю в течение пары дней</span>
    <span class="pill">Идеи · Ошибки · Сотрудничество</span>
  </div>
</section>

<div class="contact-layout">
  <div class="contact-card">
    <h2>Написать сообщение</h2>
    <p class="contact-card__lead">Заполните форму — сообщение уйдёт мне на почту. Поля «Имя» и «Сообщение» обязательны.</p>
    <form id="feedback-form" class="contact-form" data-public-key="t-4DbFO8bP-JMx9aT" data-service-id="service_i1rejo2" data-template-id="template_lynygyr" novalidate>
      <div class="field">
        <label for="name">Ваше имя</label>
        <input id="name" name="name" type="text" placeholder="Как к вам обращаться?" autocomplete="name" required>
      </div>
      <div class="field">
        <label for="message">Сообщение</label>
        <textarea id="message" name="message" placeholder="Что хотите сказать?" required></textarea>
      </div>
      <button type="submit" class="btn btn--primary contact-form__submit">
        <span class="contact-form__label">Отправить сообщение</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
      </button>
      <p id="status" class="form-status" role="status" aria-live="polite"></p>
    </form>
  </div>

  <aside class="contact-aside" aria-label="Другие способы связи">
    <div class="contact-aside__card">
      <h3>seevaa57@gmail.com</h3>
      <p>Почта для прямых вопросов, предложений и сотрудничества.</p>
      <a class="btn btn--ghost btn--sm" href="mailto:seevaa57@gmail.com">Написать на почту</a>
    </div>
    <div class="contact-aside__card">
      <h3>GitHub</h3>
      <p>Исходный код сайта, проекты и эксперименты — всё в открытом доступе.</p>
      <a class="btn btn--ghost btn--sm" href="https://github.com/Showtimeeee" target="_blank" rel="noopener noreferrer">Открыть профиль</a>
    </div>
    <p class="contact-note">Если форма временно недоступна, напишите на seevaa57@gmail.com напрямую — сообщение не потеряется.</p>
  </aside>
</div>

<script src="https://cdn.jsdelivr.net/npm/emailjs-com@3/dist/email.min.js"></script>
