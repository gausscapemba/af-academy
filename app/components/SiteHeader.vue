<script setup lang="ts">
import logo from '~/assets/logos/logo-conjunto-completo.svg'

const route = useRoute()
const menuOpen = ref(false)

function openMenu() {
  menuOpen.value = true
  document.body.classList.add('af-menu-open')
}

function closeMenu() {
  menuOpen.value = false
  document.body.classList.remove('af-menu-open')
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    closeMenu()
  }
}

watch(() => route.fullPath, closeMenu)

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.classList.remove('af-menu-open')
})
</script>

<template>
  <header>
    <div class="af-header-inner">
      <NuxtLink to="/" aria-label="Ir para a página inicial da AF Academia">
        <img class="af-header-full-logo" :src="logo" alt="AF Academia e Áurea & Fonseca" width="260">
      </NuxtLink>
      <button
        class="af-menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="af-mobile-navigation"
        :aria-label="menuOpen ? 'Fechar menu principal' : 'Abrir menu principal'"
        @click="menuOpen ? closeMenu() : openMenu()"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      <button
        v-if="menuOpen"
        class="af-menu-backdrop"
        type="button"
        aria-label="Fechar menu"
        @click="closeMenu"
      ></button>
      <nav
        id="af-mobile-navigation"
        class="af-navigation"
        :class="{ 'af-navigation--open': menuOpen }"
        aria-label="Navegação principal"
      >
        <button
          class="af-menu-close"
          type="button"
          aria-label="Fechar menu principal"
          @click="closeMenu"
        >
          &times;
        </button>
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
