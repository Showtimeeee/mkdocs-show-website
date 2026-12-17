/* Showtime-Bro — site enhancements. No dependencies. */
(function () {
  'use strict';

  function initFeedbackForm() {
    var form = document.getElementById('feedback-form');
    if (!form) return;

    var status = document.getElementById('status');
    var submit = form.querySelector('button[type="submit"]');
    var submitLabel = submit ? submit.querySelector('.contact-form__label') : null;
    var nameField = document.getElementById('name');
    var messageField = document.getElementById('message');
    var publicKey = form.dataset.publicKey || '';
    var serviceId = form.dataset.serviceId || '';
    var templateId = form.dataset.templateId || '';
    var initialized = false;
    var sending = false;

    function setStatus(text, state) {
      if (!status) return;
      status.textContent = text;
      status.className = 'form-status' + (state ? ' is-' + state : '');
    }

    function setSending(isSending) {
      sending = isSending;
      if (!submit) return;
      submit.disabled = isSending;
      if (submitLabel) {
        submitLabel.textContent = isSending ? 'Отправляю…' : 'Отправить сообщение';
      }
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (sending) return;

      var name = nameField ? nameField.value.trim() : '';
      var message = messageField ? messageField.value.trim() : '';

      if (!name || !message) {
        setStatus('Заполните имя и сообщение — так я смогу вам ответить.', 'error');
        if (!name && nameField) nameField.focus();
        else if (messageField) messageField.focus();
        return;
      }

      if (!window.emailjs || typeof window.emailjs.send !== 'function') {
        setStatus('Форма временно недоступна. Напишите, пожалуйста, на seevaa57@gmail.com.', 'error');
        return;
      }

      if (!initialized) {
        window.emailjs.init(publicKey);
        initialized = true;
      }

      setSending(true);
      setStatus('Отправляю сообщение…', 'sending');

      window.emailjs
        .send(serviceId, templateId, { from_name: name, message: message })
        .then(function () {
          form.reset();
          setStatus('Сообщение отправлено! Спасибо за обратную связь — скоро отвечу.', 'success');
        })
        .catch(function (error) {
          if (window.console && console.error) console.error('EmailJS error:', error);
          setStatus('Не получилось отправить сообщение. Попробуйте ещё раз или напишите на seevaa57@gmail.com.', 'error');
        })
        .then(function () {
          setSending(false);
        });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFeedbackForm);
  } else {
    initFeedbackForm();
  }
})();
