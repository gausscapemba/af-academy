<script setup lang="ts">
useHead({ title: 'Contactos | AF Academia' })
</script>

<template>
  <main class="af-page-main">
    <h1>Contactos</h1>
    <div id="contact-form" class="af-info-page">
      <p class="af-info-page__lead">Estamos disponíveis para esclarecer dúvidas sobre cursos, inscrições, horários e modalidades.</p>
      <div class="af-info-page__grid">
        <section class="af-info-card">
          <h2>Telefone e WhatsApp</h2>
          <p><a href="tel:+244927390054">+244 927 390 054</a></p>
          <p><a href="tel:+244954323587">+244 954 323 587</a></p>
        </section>
        <section class="af-info-card">
          <h2>E-mail</h2>
          <p><a href="mailto:geral@afacademia.ao">geral@afacademia.ao</a></p>
        </section>
        <section class="af-info-card">
          <h2>Horário das aulas</h2>
          <p>Sábados, das 09h00 às 13h00 e das 14h00 às 18h00.</p>
        </section>
      </div>
      <section class="af-info-card">
        <h2>Localização</h2>
        <p>Colégio Nova Jóia, Bairro Popular, Luanda, Angola.</p>
        <a href="https://maps.google.com/?q=Col%C3%A9gio+Nova+J%C3%B3ia,+Bairro+Popular,+Luanda" target="_blank" rel="noopener noreferrer">Ver localização no Google Maps</a>
      </section>
      <ContactForm />
      <div class="af-info-page__actions">
        <a href="https://wa.me/244927390054">Falar pelo WhatsApp</a>
        <a href="mailto:geral@afacademia.ao">Enviar e-mail</a>
      </div>
    </div>
  </main>
</template>
