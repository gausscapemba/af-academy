<script setup lang="ts">
import { courses, courseAreas } from '~/data/courses'

const selectedArea = ref('Todos')
const showAll = ref(false)
const areas = ['Todos', ...courseAreas]
const matchingCourses = computed(() =>
  selectedArea.value === 'Todos' ? courses : courses.filter(course => course.area === selectedArea.value)
)
const visibleCourses = computed(() =>
  showAll.value ? matchingCourses.value : matchingCourses.value.slice(0, 6)
)

useHead({
  title: 'AF Academia | Formação prática em Luanda',
  meta: [{ name: 'description', content: 'Formação profissional em Luanda com cursos práticos, turmas reduzidas e acompanhamento.' }]
})
</script>

<template>
  <main>
    <section class="wp-block-cover alignfull" aria-labelledby="home-title">
      <img class="wp-block-cover__image-background" src="/images/courses/formacao3.jpg" alt="Formandos a acompanhar uma aula numa sala de formação">
      <div class="wp-block-cover__inner-container">
        <h1 id="home-title" class="has-text-align-center">Formação prática para transformar o seu futuro</h1>
        <p class="has-text-align-center">Desenvolva competências para responder aos desafios do mercado de trabalho.</p>
        <div class="wp-block-buttons"><div class="wp-block-button"><a class="wp-block-button__link" href="#cursos">Ver formações</a></div></div>
      </div>
    </section>

    <h2 id="areas-formacao" class="wp-block-heading af-course-catalog-heading">Áreas de formação</h2>
    <nav class="af-course-areas" aria-label="Áreas de formação">
      <button
        v-for="area in areas"
        :key="area"
        type="button"
        :aria-pressed="selectedArea === area"
        @click="selectedArea = area; showAll = false"
      >
        {{ area === 'Todos' ? 'Todos os cursos' : area }}
      </button>
    </nav>

    <h2 id="cursos" class="wp-block-heading af-course-catalog-heading">Cursos e Formações em Destaque</h2>
    <p class="af-course-filter-status" role="status">
      A mostrar {{ visibleCourses.length }} de {{ matchingCourses.length }} cursos.
    </p>
    <div class="af-course-grid af-course-grid--catalog">
      <CourseCard v-for="course in visibleCourses" :key="course.slug" :course="course" />
    </div>
    <button
      v-if="matchingCourses.length > 6"
      type="button"
      class="af-course-show-more"
      :aria-expanded="showAll"
      @click="showAll = !showAll"
    >
      {{ showAll ? 'Ver menos cursos' : 'Ver todos os cursos' }}
    </button>

    <section class="af-other-areas" aria-labelledby="outras-areas">
      <div><h3 id="outras-areas">Beleza e Gastronomia</h3><p>Consulte a equipa sobre cursos disponíveis e próximas turmas.</p></div>
      <a class="af-course-card__cta" href="https://wa.me/244927390054?text=Tenho%20interesse%20em%20cursos%20de%20Beleza%20e%20Gastronomia" target="_blank" rel="noopener noreferrer">Consultar opções</a>
    </section>

    <section class="af-info-page af-about-section" id="sobre-nos" aria-labelledby="sobre-title">
      <h2 id="sobre-title">Sobre nós</h2>
      <p class="af-info-page__lead">Formação prática para transformar o seu futuro.</p>
      <section class="af-info-card">
        <h3>Aprendizagem orientada para a prática</h3>
        <p>A AF Academia apresenta cursos e formações para desenvolver competências úteis nos desafios académicos e profissionais.</p>
      </section>
    </section>

    <section class="af-benefits-grid" id="beneficios" aria-label="Benefícios da AF Academia">
      <article class="af-benefit-card"><div class="af-benefit-card__icon af-benefit-card__icon--trainers"></div><h3>Formadores qualificados</h3><p>Acompanhamento por profissionais experientes.</p></article>
      <article class="af-benefit-card"><div class="af-benefit-card__icon af-benefit-card__icon--certificate"></div><h3 class="af-benefit-card__title--single-line">Certificado de conclusão</h3><p>Reconhecimento da formação concluída.</p></article>
      <article class="af-benefit-card"><div class="af-benefit-card__icon af-benefit-card__icon--support"></div><h3>Apoio personalizado</h3><p>Orientação ao longo do percurso de aprendizagem.</p></article>
    </section>

    <section class="af-home-cta">
      <h2>Próximo passo</h2>
      <p>Conheça o catálogo completo e fale com a equipa sobre a próxima turma.</p>
      <NuxtLink class="wp-element-button" to="/formacoes">Consultar catálogo completo</NuxtLink>
    </section>
  </main>
</template>
