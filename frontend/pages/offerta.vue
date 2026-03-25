<template>
  <div class="doc-page">

    <!-- Header -->
    <div class="doc-header">
      <div class="doc-header__icon">
        <svg viewBox="0 0 24 24" fill="none" class="w-7 h-7">
          <rect x="4" y="3" width="16" height="18" rx="3" stroke="currentColor" stroke-width="1.7"/>
          <path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
        </svg>
      </div>
      <div>
        <p class="doc-header__label">Юридические документы</p>
        <h1 class="doc-header__title">Публичная оферта</h1>
        <p class="doc-header__date">Редакция от 01 января 2025 г.</p>
      </div>
    </div>

    <!-- Body -->
    <div class="doc-body">

      <p class="doc-lead">
        Настоящий документ является официальным предложением (офертой) интернет‑магазина <strong>«Юпитер»</strong>
        в адрес физических и юридических лиц заключить договор розничной купли‑продажи товаров дистанционным способом.
      </p>

      <div class="doc-section">
        <h2 class="doc-section__title"><span class="doc-section__num">1</span>Термины и определения</h2>
        <div class="doc-terms">
          <div class="doc-term">
            <span class="doc-term__label">Покупатель</span>
            <span class="doc-term__text">— любое дееспособное лицо, разместившее заказ на сайте.</span>
          </div>
          <div class="doc-term">
            <span class="doc-term__label">Продавец</span>
            <span class="doc-term__text">— интернет‑магазин «Юпитер».</span>
          </div>
          <div class="doc-term">
            <span class="doc-term__label">Сайт</span>
            <span class="doc-term__text">— веб‑ресурс, расположенный по адресу jupiter‑shop58.ru.</span>
          </div>
        </div>
      </div>

      <div class="doc-section">
        <h2 class="doc-section__title"><span class="doc-section__num">2</span>Предмет договора</h2>
        <p>
          Продавец обязуется передать Покупателю товар, выбранный на сайте, а Покупатель — оплатить и принять
          данный товар на условиях настоящей оферты.
        </p>
      </div>

      <div class="doc-section">
        <h2 class="doc-section__title"><span class="doc-section__num">3</span>Оформление заказа</h2>
        <p>
          Заказ оформляется Покупателем самостоятельно через интерфейс сайта. После оформления заказа на указанный
          контактный адрес направляется подтверждение и консультация по срокам поставки.
        </p>
      </div>

      <div class="doc-section">
        <h2 class="doc-section__title"><span class="doc-section__num">4</span>Цена и порядок оплаты</h2>
        <p>
          Актуальная стоимость товара указывается на сайте. Продавец вправе изменять цены в одностороннем порядке,
          за исключением уже подтверждённых заказов. Оплата производится способами, указанными в разделе «Клиентам».
        </p>
      </div>

      <div class="doc-section">
        <h2 class="doc-section__title"><span class="doc-section__num">5</span>Доставка и приёмка товара</h2>
        <p>
          Условия, стоимость и сроки доставки согласуются при подтверждении заказа. Риск случайной гибели или
          повреждения товара переходит к Покупателю в момент передачи товара.
        </p>
      </div>

      <div class="doc-section">
        <h2 class="doc-section__title"><span class="doc-section__num">6</span>Ответственность сторон</h2>
        <p>
          Стороны несут ответственность в соответствии с законодательством РФ. Продавец не отвечает за ущерб,
          причинённый вследствие неправильного монтажа или эксплуатации товара.
        </p>
      </div>

      <div class="doc-section">
        <h2 class="doc-section__title"><span class="doc-section__num">7</span>Заключительные положения</h2>
        <p>
          Размещение заказа на сайте означает согласие с условиями настоящей оферты. Продавец вправе изменять
          условия оферты, публикуя новую редакцию на сайте.
        </p>
      </div>

      <!-- Acceptance note -->
      <div class="doc-note">
        <svg class="doc-note__icon" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6"/>
          <path d="M12 8v4M12 16h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
        <p>
          Оформляя заказ, вы подтверждаете, что ознакомились с условиями оферты и принимаете их в полном объёме.
          По вопросам сотрудничества свяжитесь с нами через форму
          <NuxtLink to="/feedback" class="doc-link">обратной связи</NuxtLink>.
        </p>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Публичная оферта — Юпитер' })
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

/* Terms grid */
.doc-terms {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.doc-term {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px;
  font-size: 14px;
  color: #475569;
  line-height: 1.7;
  padding: 10px 14px;
  background: #f8fafc;
  border-radius: 10px;
  border-left: 3px solid #F59E0B;
}
.doc-term__label {
  font-weight: 700;
  color: #1E3A8A;
  white-space: nowrap;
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
