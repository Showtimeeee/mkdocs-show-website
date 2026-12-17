---
description: "Принципы программирования простыми словами: SOLID, ACID, KISS, DRY, YAGNI и Separation of Concerns с понятными объяснениями."
hide:
  - toc
---

<section class="page-hero accent-emerald" aria-labelledby="principles-title">
  <p class="eyebrow">Фундамент разработки</p>
  <h1 id="principles-title">Принципы программирования</h1>
  <p>Фундаментальные рекомендации и лучшие практики, которые служат ориентиром для написания качественного, понятного и легко поддерживаемого кода.</p>
  <div class="page-hero__meta">
    <span class="pill pill--accent">13 принципов</span>
    <span class="pill">SOLID · ACID</span>
    <span class="pill">KISS · DRY · YAGNI · SoC</span>
  </div>
</section>

<div class="lead-note">
  <p><strong>Принципы программирования</strong> — это философские концепции и проверенные правила проектирования. Они не заменяют опыт, но помогают принимать решения, которые делают код проще, надёжнее и дешевле в сопровождении.</p>
</div>

<div class="catalog-section accent-violet">
  <div class="catalog-heading">
    <h2><span class="catalog-heading__dot" aria-hidden="true"></span> SOLID</h2>
    <span class="catalog-heading__count">5 принципов ООП-дизайна</span>
  </div>
  <div class="catalog-grid catalog-grid--two">
    <a class="letter-card" href="../solid/srp/">
      <span class="letter-card__badge" aria-hidden="true">S</span>
      <span class="letter-card__body">
        <h3>Single Responsibility</h3>
        <p>Принцип единственной ответственности: у класса должна быть только одна причина для изменения.</p>
      </span>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="letter-card" href="../solid/ocp/">
      <span class="letter-card__badge" aria-hidden="true">O</span>
      <span class="letter-card__body">
        <h3>Open/Closed</h3>
        <p>Принцип открытости/закрытости: классы открыты для расширения, но закрыты для модификации.</p>
      </span>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="letter-card" href="../solid/lsp/">
      <span class="letter-card__badge" aria-hidden="true">L</span>
      <span class="letter-card__body">
        <h3>Liskov Substitution</h3>
        <p>Принцип подстановки Лисков: объекты подклассов должны заменять объекты базового класса без сбоев.</p>
      </span>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="letter-card" href="../solid/isp/">
      <span class="letter-card__badge" aria-hidden="true">I</span>
      <span class="letter-card__body">
        <h3>Interface Segregation</h3>
        <p>Принцип разделения интерфейсов: клиенты не должны зависеть от методов, которые они не используют.</p>
      </span>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="letter-card" href="../solid/dip/">
      <span class="letter-card__badge" aria-hidden="true">D</span>
      <span class="letter-card__body">
        <h3>Dependency Inversion</h3>
        <p>Принцип инверсии зависимостей: зависимости строятся на абстракциях, а не на конкретных деталях.</p>
      </span>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
  </div>
</div>

<div class="catalog-section accent-cyan">
  <div class="catalog-heading">
    <h2><span class="catalog-heading__dot" aria-hidden="true"></span> ACID</h2>
    <span class="catalog-heading__count">4 свойства транзакций</span>
  </div>
  <div class="catalog-grid catalog-grid--two">
    <a class="letter-card" href="../acid/atomicity/">
      <span class="letter-card__badge" aria-hidden="true">A</span>
      <span class="letter-card__body">
        <h3>Atomicity — атомарность</h3>
        <p>Транзакция выполняется целиком или не выполняется вовсе: промежуточных состояний не бывает.</p>
      </span>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="letter-card" href="../acid/consistency/">
      <span class="letter-card__badge" aria-hidden="true">C</span>
      <span class="letter-card__body">
        <h3>Consistency — согласованность</h3>
        <p>Транзакция переводит базу данных из одного корректного состояния в другое.</p>
      </span>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="letter-card" href="../acid/Isolation/">
      <span class="letter-card__badge" aria-hidden="true">I</span>
      <span class="letter-card__body">
        <h3>Isolation — изолированность</h3>
        <p>Параллельные транзакции не влияют друг на друга и выполняются как последовательные.</p>
      </span>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="letter-card" href="../acid/durability/">
      <span class="letter-card__badge" aria-hidden="true">D</span>
      <span class="letter-card__body">
        <h3>Durability — устойчивость</h3>
        <p>После фиксации транзакции изменения сохраняются даже при сбое или перезапуске системы.</p>
      </span>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
  </div>
</div>

<div class="catalog-section accent-amber">
  <div class="catalog-heading">
    <h2><span class="catalog-heading__dot" aria-hidden="true"></span> Другие принципы проектирования</h2>
    <span class="catalog-heading__count">4 принципа</span>
  </div>
  <div class="catalog-grid catalog-grid--two">
    <a class="letter-card" href="../kiss/">
      <span class="letter-card__badge" aria-hidden="true">K</span>
      <span class="letter-card__body">
        <h3>KISS — Keep It Simple, Stupid</h3>
        <p>«Делай проще, глупец»: выбирайте самое простое решение, которое работает.</p>
      </span>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="letter-card" href="../dry/">
      <span class="letter-card__badge" aria-hidden="true">D</span>
      <span class="letter-card__body">
        <h3>DRY — Don’t Repeat Yourself</h3>
        <p>«Не повторяйся»: каждое знание должно иметь единственный источник правды в коде.</p>
      </span>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="letter-card" href="../yagni/">
      <span class="letter-card__badge" aria-hidden="true">Y</span>
      <span class="letter-card__body">
        <h3>YAGNI — You Aren’t Gonna Need It</h3>
        <p>«Вам это не понадобится»: не реализуйте функциональность, которая нужна только в теории.</p>
      </span>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="letter-card" href="../soc/">
      <span class="letter-card__badge" aria-hidden="true">S</span>
      <span class="letter-card__body">
        <h3>SoC — Separation of Concerns</h3>
        <p>Разделение ответственности: разные задачи должны жить в разных модулях и слоях.</p>
      </span>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
  </div>
</div>

> Иногда, чтобы соблюсти **KISS** (простоту), приходится нарушить **DRY** (дублирование): создание сложной абстракции для двух строк кода сделает систему только хуже.

<div class="info-banner">
  <div>
    <h3>Закрепить на практике</h3>
    <p>Паттерны проектирования показывают, как эти принципы применяются в реальном коде, а разбор SOLID помогает глубже понять каждый из них.</p>
  </div>
  <div class="info-banner__actions">
    <a class="btn btn--primary" href="../../patterns/patterns/">К паттернам</a>
    <a class="btn btn--ghost" href="../solid/srp/">Начать с SOLID</a>
  </div>
</div>
