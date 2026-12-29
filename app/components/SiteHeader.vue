<script setup lang="ts">
import logo from '~/assets/logos/logo-conjunto-completo.svg'
</script>

<template>
  <header>
    <div class="af-header-inner">
      <NuxtLink to="/" aria-label="Ir para a página inicial da AF Academia">
        <img class="af-header-full-logo" :src="logo" alt="AF Academia e Áurea & Fonseca" width="260">
      </NuxtLink>
      <nav class="af-navigation" aria-label="Navegação principal">
        <NuxtLink to="/">Início</NuxtLink>
        <NuxtLink to="/formacoes">Formações</NuxtLink>
        <NuxtLink to="/sobre-nos">Sobre nós</NuxtLink>
        <NuxtLink to="/galeria">Galeria</NuxtLink>
        <NuxtLink to="/noticias-e-novidades">Notícias</NuxtLink>
        <NuxtLink to="/contactos">Contactos</NuxtLink>
      </nav>
    </div>
  </header>
</template>
