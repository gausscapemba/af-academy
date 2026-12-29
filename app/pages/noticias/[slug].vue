<script setup lang="ts">
const route = useRoute()
const article = computed(() => {
  if (route.params.slug === 'como-escolher-uma-formacao') {
    return {
      title: 'Como escolher uma formação alinhada com os seus objetivos',
      sections: [
        { heading: 'Comece pelos seus objetivos', text: 'Escolher uma formação começa por identificar as competências que pretende desenvolver e como as vai aplicar no seu percurso académico ou profissional.' },
        { heading: 'Compare as opções', text: 'Consulte a área, os conteúdos, o formato, a duração e o investimento de cada curso. Confirme ainda a data da próxima turma com a equipa.' }
      ]
    }
  }
  return {
    title: 'Como tirar melhor proveito de uma formação prática',
    sections: [
      { heading: 'Antes das aulas', text: 'Confirme o horário, o local ou o formato da turma. Consulte os objetivos e prepare perguntas sobre os temas que pretende aprofundar.' },
      { heading: 'Durante a formação', text: 'Participe nas atividades práticas, organize as suas anotações e procure relacionar os conceitos com situações reais.' }
    ]
  }
})

useHead({ title: computed(() => `${article.value.title} | AF Academia`) })
</script>

<template>
  <main class="af-page-main">
    <h1>{{ article.title }}</h1>
    <div class="af-info-page">
      <section v-for="section in article.sections" :key="section.heading" class="af-info-card">
        <h2>{{ section.heading }}</h2>
        <p>{{ section.text }}</p>
      </section>
      <div class="af-info-page__actions"><NuxtLink to="/formacoes">Consultar formações</NuxtLink></div>
    </div>
  </main>
</template>
