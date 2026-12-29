<script setup lang="ts">
import logo from '~/assets/logos/logo-conjunto-completo-negativo.svg'
</script>

<template>
  <footer class="af-footer" aria-label="Rodapé da AF Academia">
    <div class="af-footer__inner">
      <section class="af-footer__brand" aria-label="Sobre a AF Academia">
        <NuxtLink class="af-footer__logo" to="/" aria-label="Ir para a página inicial">
          <img :src="logo" alt="AF Academia e Áurea & Fonseca" width="280">
        </NuxtLink>
        <p>Formação prática para transformar o seu futuro.</p>
      </section>
      <section class="af-footer__links" aria-label="Explorar">
        <h3>Explorar</h3>
        <ul>
          <li><NuxtLink to="/">Início</NuxtLink></li>
          <li><NuxtLink to="/formacoes">Formações</NuxtLink></li>
          <li><NuxtLink to="/sobre-nos">Sobre nós</NuxtLink></li>
          <li><NuxtLink to="/galeria">Galeria</NuxtLink></li>
          <li><NuxtLink to="/noticias-e-novidades">Notícias</NuxtLink></li>
          <li><NuxtLink to="/contactos">Contactos</NuxtLink></li>
        </ul>
      </section>
      <section class="af-footer__contact" aria-label="Localização e contacto">
        <h3>Localização</h3>
        <a class="af-footer__location" href="https://maps.google.com/?q=Col%C3%A9gio+Nova+J%C3%B3ia,+Bairro+Popular,+Luanda" target="_blank" rel="noopener noreferrer">
          <svg class="af-footer__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"></path><circle cx="12" cy="10" r="2.5"></circle></svg>
          <span class="af-footer__address"><strong>Colégio Nova Jóia</strong>, Bairro Popular, Luanda, Angola</span>
        </a>
      </section>
    </div>
    <div class="af-footer__bottom"><p>&copy; 2026 AF Academia. Todos os direitos reservados.</p></div>
  </footer>
  <a class="af-whatsapp-float" href="https://wa.me/244927390054" target="_blank" rel="noopener noreferrer" aria-label="Contactar pelo WhatsApp">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7A8.5 8.5 0 0 1 7.9 18.9L3 20l1.2-4.8A8.5 8.5 0 1 1 20.5 11.7Z"></path><path d="M8.4 7.3c.25-.52.52-.53.82-.54h.7c.22 0 .42.12.52.39l.95 2.2c.11.26.07.56-.14.75l-.77.73c.72 1.44 1.83 2.55 3.27 3.27l.73-.77c.19-.21.49-.25.75-.14l2.2.95c.27.12.41.42.35.71-.21 1.01-.99 1.86-1.98 2.11-.96.24-2.13.04-3.15-.45-2.08-1.01-4.5-3.43-5.51-5.51-.49-1.02-.69-2.19-.45-3.15.15-.59.57-1.12 1.21-1.45Z" fill="currentColor" stroke="none"></path></svg>
  </a>
</template>
