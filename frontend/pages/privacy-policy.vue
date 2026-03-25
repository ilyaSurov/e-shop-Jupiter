<template>
  <div class="doc-page">

    <!-- Header -->
    <div class="doc-header">
      <div class="doc-header__icon">
        <svg viewBox="0 0 24 24" fill="none" class="w-7 h-7">
          <path d="M12 3 4 7v5c0 5 3.5 8.5 8 9 4.5-.5 8-4 8-9V7l-8-4z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
          <path d="m9 12 2 2 4-4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <div>
        <p class="doc-header__label">Юридические документы</p>
        <h1 class="doc-header__title">Политика конфиденциальности</h1>
        <p class="doc-header__date">Редакция от 01 января 2025 г.</p>
      </div>
    </div>

    <!-- Body -->
    <div class="doc-body">

      <p class="doc-lead">
        Настоящая политика конфиденциальности описывает, как интернет‑магазин <strong>«Юпитер»</strong>
        обрабатывает и защищает персональные данные пользователей сайта.
      </p>

      <div class="doc-section">
        <h2 class="doc-section__title"><span class="doc-section__num">1</span>Общие положения</h2>
        <p>
          Мы обрабатываем персональные данные в соответствии с действующим законодательством Российской Федерации.
          Используя сайт, вы соглашаетесь с условиями настоящей политики.
        </p>
      </div>

      <div class="doc-section">
        <h2 class="doc-section__title"><span class="doc-section__num">2</span>Какие данные мы собираем</h2>
        <ul class="doc-list">
          <li>Контактные данные: имя, адрес электронной почты, номер телефона.</li>
          <li>Данные для доставки: адрес доставки, контактное лицо.</li>
          <li>Технические данные: IP‑адрес, данные о браузере и устройстве, cookies.</li>
        </ul>
      </div>

      <div class="doc-section">
        <h2 class="doc-section__title"><span class="doc-section__num">3</span>Цели обработки данных</h2>
        <ul class="doc-list">
          <li>Оформление и сопровождение заказов.</li>
          <li>Обратная связь и поддержка пользователей.</li>
          <li>Улучшение работы сайта и качества сервиса.</li>
          <li>Направление информационных и сервисных уведомлений.</li>
        </ul>
      </div>

      <div class="doc-section">
        <h2 class="doc-section__title"><span class="doc-section__num">4</span>Передача данных третьим лицам</h2>
        <p>
          Мы не передаём персональные данные третьим лицам, за исключением случаев, когда это необходимо для исполнения
          договора (службы доставки, платёжные системы) или предусмотрено законом.
        </p>
      </div>

      <div class="doc-section">
        <h2 class="doc-section__title"><span class="doc-section__num">5</span>Хранение и защита данных</h2>
        <p>
          Мы принимаем организационные и технические меры для защиты данных от несанкционированного доступа, изменения
          и разглашения. Срок хранения зависит от целей обработки и требований законодательства.
        </p>
      </div>

      <div class="doc-section">
        <h2 class="doc-section__title"><span class="doc-section__num">6</span>Права пользователя</h2>
        <p>
          Вы вправе запросить доступ к своим данным, их уточнение, блокирование или удаление,
          направив обращение в службу поддержки.
        </p>
      </div>

      <div class="doc-section">
        <h2 class="doc-section__title"><span class="doc-section__num">7</span>Изменение политики</h2>
        <p>
          Мы можем обновлять данную политику. Актуальная версия всегда доступна на этой странице.
          Продолжение использования сайта после изменения политики означает согласие с её новой редакцией.
        </p>
      </div>

      <!-- Footer note -->
      <div class="doc-note">
        <svg class="doc-note__icon" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6"/>
          <path d="M12 8v4M12 16h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
        <p>По всем вопросам, связанным с обработкой персональных данных, обращайтесь через форму
          <NuxtLink to="/feedback" class="doc-link">обратной связи</NuxtLink>.
        </p>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Политика конфиденциальности — Юпитер' })
</script>

<style scoped>
.doc-page {
  max-width: 860px;
  margin: 0 auto;
}

/* Header */
.doc-header {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  background: linear-gradient(135deg, #1E3A8A 0%, #1e4bb8 100%);
  border-radius: 20px;
  padding: 32px 36px;
  margin-bottom: 8px;
  color: #fff;
}
.doc-header__icon {
  flex-shrink: 0;
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: rgba(255,255,255,0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  margin-top: 2px;
}
.doc-header__label {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.6);
  margin-bottom: 6px;
}
.doc-header__title {
  font-size: 26px;
  font-weight: 700;
  line-height: 1.2;
  color: #fff;
}
.doc-header__date {
  margin-top: 8px;
  font-size: 13px;
  color: rgba(255,255,255,0.55);
}

/* Body card */
.doc-body {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 40px 44px;
  box-shadow: 0 2px 12px rgba(30,58,138,0.06);
}
@media (max-width: 640px) {
  .doc-header { padding: 24px 20px; flex-direction: column; gap: 14px; }
  .doc-header__title { font-size: 20px; }
  .doc-body { padding: 24px 20px; }
}

/* Lead paragraph */
.doc-lead {
  font-size: 15px;
  color: #475569;
  line-height: 1.75;
  margin-bottom: 36px;
  padding-bottom: 28px;
  border-bottom: 1px solid #f1f5f9;
}
.doc-lead strong {
  color: #1E3A8A;
  font-weight: 600;
}

/* Section */
.doc-section {
  margin-bottom: 32px;
  padding-bottom: 32px;
  border-bottom: 1px solid #f1f5f9;
}
.doc-section:last-of-type {
  border-bottom: none;
  margin-bottom: 28px;
}
.doc-section__title {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 16px;
  font-weight: 700;
  color: #1E3A8A;
  margin-bottom: 14px;
}
.doc-section__num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: #FFF7ED;
  color: #F59E0B;
  font-size: 13px;
  font-weight: 700;
}
.doc-section p {
  font-size: 14px;
  color: #475569;
  line-height: 1.8;
}

/* List */
.doc-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.doc-list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  color: #475569;
  line-height: 1.7;
}
.doc-list li::before {
  content: '';
  flex-shrink: 0;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #F59E0B;
  margin-top: 8px;
}

/* Note box */
.doc-note {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background: #EFF6FF;
  border: 1px solid #BFDBFE;
  border-radius: 12px;
  padding: 16px 18px;
  margin-top: 8px;
}
.doc-note__icon {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: #3B82F6;
  margin-top: 1px;
}
.doc-note p {
  font-size: 13px;
  color: #1d4ed8;
  line-height: 1.6;
}
.doc-link {
  color: #1E3A8A;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.doc-link:hover { color: #F59E0B; }
</style>
