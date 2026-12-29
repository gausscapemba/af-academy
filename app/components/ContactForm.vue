<script setup lang="ts">
const submitted = ref(false)
const status = ref<'success' | 'error' | null>(null)

function submitForm() {
  submitted.value = true
  status.value = 'success'
}
</script>

<template>
  <div class="af-contact-form-wrap">
    <h3>Envie-nos uma mensagem</h3>
    <p v-if="status === 'success'" class="af-contact-form__notice af-contact-form__notice--success" role="status">
      A sua mensagem foi preparada. Entre em contacto através do WhatsApp para confirmação imediata.
    </p>
    <form v-if="!submitted" class="af-contact-form" @submit.prevent="submitForm">
      <div class="af-contact-form__grid">
        <p><label for="contact-name">Nome *</label><input id="contact-name" name="name" autocomplete="name" required></p>
        <p><label for="contact-email">E-mail *</label><input id="contact-email" name="email" type="email" autocomplete="email" required></p>
        <p><label for="contact-phone">Telefone (opcional)</label><input id="contact-phone" name="phone" type="tel" autocomplete="tel"></p>
      </div>
      <p><label for="contact-message">Mensagem *</label><textarea id="contact-message" name="message" rows="5" required></textarea></p>
      <p class="af-contact-form__privacy">Os dados serão usados apenas para responder ao seu pedido de contacto.</p>
      <button class="wp-element-button" type="submit">Enviar mensagem</button>
    </form>
  </div>
</template>
