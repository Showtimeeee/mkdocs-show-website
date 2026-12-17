---
description: "Каталог паттернов проектирования GoF с простыми объяснениями: порождающие, структурные и поведенческие паттерны."
hide:
  - toc
---

<section class="page-hero accent-pink" aria-labelledby="patterns-title">
  <p class="eyebrow">Каталог GoF</p>
  <h1 id="patterns-title">Паттерны проектирования</h1>
  <p>Проверенные решения типовых задач разработки: помогают писать гибкий и понятный код, избавляют от изобретения велосипедов и дают разработчикам общий язык.</p>
  <div class="page-hero__meta">
    <span class="pill pill--accent">15 паттернов</span>
    <span class="pill">Порождающие</span>
    <span class="pill">Структурные</span>
    <span class="pill">Поведенческие</span>
  </div>
</section>

<div class="lead-note">
  <p>Паттерны программирования — это проверенные решения задач, которые постоянно возникают при разработке ПО. Они делают архитектуру более организованной, упрощают повторное использование решений и помогают легче адаптировать систему к изменениям.</p>
  <p>Ниже — 15 классических паттернов «Банды четырёх» (Gang of Four), разделённых на три категории. Выбирайте нужную и переходите к разбору.</p>
</div>

<div class="catalog-section accent-violet">
  <div class="catalog-heading">
    <h2><span class="catalog-heading__dot" aria-hidden="true"></span> Порождающие паттерны</h2>
    <span class="catalog-heading__count">Creational · 5 паттернов</span>
  </div>
  <div class="catalog-grid">
    <a class="catalog-card" href="../singleton/">
      <span class="catalog-card__kicker">Порождающий</span>
      <h3>Singleton</h3>
      <p>Гарантирует, что у класса есть только один экземпляр, и предоставляет глобальную точку доступа к нему.</p>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="catalog-card" href="../factory_p/">
      <span class="catalog-card__kicker">Порождающий</span>
      <h3>Factory Method</h3>
      <p>Определяет интерфейс для создания объектов, позволяя подклассам выбирать, какой класс инстанцировать.</p>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="catalog-card" href="../abstract_factory_p/">
      <span class="catalog-card__kicker">Порождающий</span>
      <h3>Abstract Factory</h3>
      <p>Создаёт семейства связанных объектов, не указывая их конкретные классы.</p>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="catalog-card" href="../builder_b/">
      <span class="catalog-card__kicker">Порождающий</span>
      <h3>Builder</h3>
      <p>Разделяет конструирование сложного объекта и его представление, позволяя собирать объект пошагово.</p>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="catalog-card" href="../prototype_p/">
      <span class="catalog-card__kicker">Порождающий</span>
      <h3>Prototype</h3>
      <p>Копирует существующие объекты вместо создания новых с нуля.</p>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
  </div>
</div>

<div class="catalog-section accent-cyan">
  <div class="catalog-heading">
    <h2><span class="catalog-heading__dot" aria-hidden="true"></span> Структурные паттерны</h2>
    <span class="catalog-heading__count">Structural · 5 паттернов</span>
  </div>
  <div class="catalog-grid">
    <a class="catalog-card" href="../adapter_p/">
      <span class="catalog-card__kicker">Структурный</span>
      <h3>Adapter</h3>
      <p>Позволяет несовместимым интерфейсам работать вместе, оборачивая один объект в другой.</p>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="catalog-card" href="../decorator_p/">
      <span class="catalog-card__kicker">Структурный</span>
      <h3>Decorator</h3>
      <p>Динамически добавляет объектам новые возможности, не изменяя их исходный код.</p>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="catalog-card" href="../facade/">
      <span class="catalog-card__kicker">Структурный</span>
      <h3>Facade</h3>
      <p>Упрощает работу со сложной подсистемой, предоставляя единый и понятный интерфейс.</p>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="catalog-card" href="../proxy/">
      <span class="catalog-card__kicker">Структурный</span>
      <h3>Proxy</h3>
      <p>Контролирует доступ к объекту: ленивая загрузка, кеширование, права доступа и логирование.</p>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="catalog-card" href="../pageobject/">
      <span class="catalog-card__kicker">Структурный · тестирование</span>
      <h3>Page Object</h3>
      <p>Абстрагирует веб-страницы в объекты: особенно полезен для поддерживаемых UI-тестов.</p>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
  </div>
</div>

<div class="catalog-section accent-pink">
  <div class="catalog-heading">
    <h2><span class="catalog-heading__dot" aria-hidden="true"></span> Поведенческие паттерны</h2>
    <span class="catalog-heading__count">Behavioral · 5 паттернов</span>
  </div>
  <div class="catalog-grid">
    <a class="catalog-card" href="../observer_p/">
      <span class="catalog-card__kicker">Поведенческий</span>
      <h3>Observer</h3>
      <p>Уведомляет зависимые объекты об изменениях состояния — например, события интерфейса или подписки.</p>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="catalog-card" href="../strategy_p/">
      <span class="catalog-card__kicker">Поведенческий</span>
      <h3>Strategy</h3>
      <p>Инкапсулирует семейство алгоритмов, делая их взаимозаменяемыми.</p>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="catalog-card" href="../%D1%81ommand_p/">
      <span class="catalog-card__kicker">Поведенческий</span>
      <h3>Command</h3>
      <p>Превращает запросы в объекты, поддерживая отмену операций и очередь команд.</p>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="catalog-card" href="../state_p/">
      <span class="catalog-card__kicker">Поведенческий</span>
      <h3>State</h3>
      <p>Меняет поведение объекта в зависимости от его внутреннего состояния.</p>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
    <a class="catalog-card" href="../chain_of_responsibility_p/">
      <span class="catalog-card__kicker">Поведенческий</span>
      <h3>Chain of Responsibility</h3>
      <p>Передаёт запрос по цепочке обработчиков, пока один из них не обработает его.</p>
      <span class="catalog-card__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
    </a>
  </div>
</div>

<div class="info-banner">
  <div>
    <h3>Проверьте себя и двигайтесь дальше</h3>
    <p>Пройдите тест на знание GoF-паттернов или переходите к разделу алгоритмов — там визуализации, эвристики и метаэвристики.</p>
  </div>
  <div class="info-banner__actions">
    <a class="btn btn--primary" href="../gof_patterns.html">Пройти тест GoF</a>
    <a class="btn btn--ghost" href="../../algorithms/algorithms/">К алгоритмам</a>
  </div>
</div>
