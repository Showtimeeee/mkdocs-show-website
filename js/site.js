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

  function initHeroTerminal() {
    var body = document.querySelector('.hero-terminal__body');
    if (!body) return;

    var reduceMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    var scenes = [
      {
        cmd: 'whoami',
        out: [{ html: 'vadim <span class="term-muted">// qa automation engineer</span>' }]
      },
      {
        cmd: 'ls ./knowledge',
        out: [{
          html: '<span class="term-violet">guides/</span> <span class="term-cyan">trainers/</span> <span class="term-amber">patterns/</span> <span class="term-green">projects/</span>'
        }]
      },
      {
        cmd: 'cat manifesto.txt',
        out: [{ html: '«Меньше воды. Больше применимых знаний.»', cls: 'term-quote' }]
      },
      {
        cmd: 'git status -sb',
        out: [
          { html: '<span class="term-muted">## main...origin/main</span>' },
          { html: '<span class="term-green">✔</span> working tree clean <span class="term-muted">// ready to ship</span>' }
        ]
      },
      {
        cmd: 'pytest -q',
        out: [
          { html: '<span class="term-green">42 passed</span> <span class="term-muted">in 1.24s</span>' },
          { html: '<span class="term-muted">// quality is not an accident</span>' }
        ]
      },
      {
        cmd: 'docker ps --format "{{.Names}}"',
        out: [{
          html: '<span class="term-cyan">api</span> <span class="term-violet">db</span> <span class="term-amber">tests</span> <span class="term-muted">// all running</span>'
        }]
      },
      {
        cmd: 'python --version',
        out: [{ html: 'Python 3.12 <span class="term-muted">// batteries included</span>' }]
      },
      {
        cmd: 'cat stack.txt',
        out: [
          { html: '<span class="term-cyan">Python</span> · <span class="term-violet">Pytest</span> · <span class="term-amber">Playwright</span>' },
          { html: '<span class="term-green">Docker</span> · <span class="term-cyan">CI/CD</span> · <span class="term-muted">Git · API</span>' }
        ]
      },
      {
        cmd: 'echo $MISSION',
        out: [{
          html: '<span class="term-cyan">учиться</span> · <span class="term-violet">тестировать</span> · <span class="term-amber">автоматизировать</span>'
        }]
      }
    ];

    var groups = [];
    var activeTyped = null;
    var sceneIndex = 3;
    var maxGroups = 2;

    function later(fn, delay) {
      return window.setTimeout(fn, delay);
    }

    function typeCommand(element, text, done) {
      var index = 0;

      function step() {
        element.textContent = text.slice(0, index);
        if (index === text.length) {
          done();
          return;
        }
        index += 1;
        later(step, 24 + Math.random() * 34);
      }

      step();
    }

    function addScene() {
      if (activeTyped) activeTyped.classList.remove('term-cursor');

      var scene = scenes[sceneIndex];
      var command = document.createElement('p');
      command.className = 'term-line term-command';
      command.innerHTML =
        '<span class="term-path">~/showtime-bro</span> ' +
        '<span class="term-prompt">$</span> ' +
        '<span class="term-typed term-cursor"></span>';
      body.appendChild(command);

      var group = [command];
      var typed = command.querySelector('.term-typed');
      activeTyped = typed;

      typeCommand(typed, scene.cmd, function () {
        var delay = 140;

        scene.out.forEach(function (line) {
          later(function () {
            var output = document.createElement('p');
            output.className = 'term-line term-out' + (line.cls ? ' ' + line.cls : '');
            output.innerHTML = line.html;
            body.appendChild(output);
            group.push(output);
          }, delay);
          delay += 150;
        });

        later(function () {
          groups.push(group);
          if (groups.length > maxGroups) {
            var old = groups.shift();
            old.forEach(function (line) {
              line.classList.add('term-leave');
            });
            later(function () {
              old.forEach(function (line) {
                if (line.parentNode) line.parentNode.removeChild(line);
              });
            }, 320);
          }

          sceneIndex = (sceneIndex + 1) % scenes.length;
          later(addScene, 2700);
        }, delay + 80);
      });
    }

    later(function () {
      body.classList.add('is-clearing');
      later(function () {
        body.classList.remove('is-clearing');
        body.innerHTML = '';
        addScene();
      }, 340);
    }, 3200);
  }

  function init() {
    initFeedbackForm();
    initHeroTerminal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
