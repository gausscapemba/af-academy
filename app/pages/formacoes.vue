<script setup lang="ts">
import { courses } from '~/data/courses'
useHead({
  title: 'Formações | AF Academia',
  meta: [{ name: 'description', content: 'Consulte cursos e formações da AF Academia, incluindo área, formato, duração e investimento.' }]
})
</script>

<template>
  <main class="af-page-main">
    <h1>Formações</h1>
    <section class="af-course-details">
      <p class="af-course-details__intro">Abra cada curso para consultar a área, duração, modalidade, investimento e detalhes. Os valores marcados como “A confirmar” devem ser validados com a equipa.</p>
      <p>As formações incluem aulas aos sábados, formadores qualificados, metodologia prática, certificado de conclusão, material de apoio e acompanhamento personalizado.</p>
      <h2 class="af-course-details__heading">Cursos e formações</h2>
      <div class="af-course-details__list">
        <details v-for="course in courses" :key="course.slug" :id="course.slug" class="af-course-detail">
          <summary><h3 class="af-course-detail__title">{{ course.title }}</h3></summary>
          <div class="af-course-detail__body">
            <dl class="af-course-detail__facts">
              <div><dt>Área</dt><dd>{{ course.area }}</dd></div>
              <div><dt>Duração</dt><dd>{{ course.duration }}</dd></div>
              <div><dt>Modalidade</dt><dd>{{ course.modality }}</dd></div>
              <div><dt>Preço</dt><dd>{{ course.price }}</dd></div>
              <div v-if="course.location"><dt>Local</dt><dd>{{ course.location }}</dd></div>
              <div v-if="course.audience"><dt>Público-alvo</dt><dd>{{ course.audience }}</dd></div>
            </dl>
            <h4>Detalhes do curso</h4>
            <p>{{ course.description }}</p>
            <ul v-if="course.bullets"><li v-for="bullet in course.bullets" :key="bullet">{{ bullet }}</li></ul>
            <a class="af-course-card__cta" :href="`https://wa.me/244927390054?text=${encodeURIComponent(`Tenho interesse no curso: ${course.title}`)}`" target="_blank" rel="noopener noreferrer">Pedir informações pelo WhatsApp</a>
          </div>
        </details>
      </div>
    </section>
  </main>
</template>
