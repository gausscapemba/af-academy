<script setup lang="ts">
import type { Course } from '~/data/courses'

const props = defineProps<{ course: Course }>()
const open = ref(false)
const dialog = ref<HTMLDialogElement | null>(null)
const whatsappUrl = computed(() =>
  `https://wa.me/244927390054?text=${encodeURIComponent(`Tenho interesse no curso: ${props.course.title}`)}`
)

function showDetails() {
  open.value = true
  nextTick(() => dialog.value?.showModal())
}

function closeDetails() {
  dialog.value?.close()
  open.value = false
}
</script>

<template>
  <article class="af-course-card" :data-course-area="course.area">
    <figure class="af-course-card__media">
      <img
        :src="course.image"
        :alt="course.title"
        :style="{ objectPosition: course.imagePosition || 'center' }"
        loading="lazy"
        decoding="async"
      >
      <figcaption v-if="course.price && !/confirmar|consulta|por definir/i.test(course.price)" class="af-course-card__price-badge">
        Investimento: {{ course.price }}
      </figcaption>
    </figure>
    <h3>{{ course.title }}</h3>
    <dl class="af-course-card__quick-facts">
      <div v-if="course.price && /confirmar|consulta|por definir/i.test(course.price)">
        <dt>Investimento</dt>
        <dd>{{ course.price }}</dd>
      </div>
      <div>
        <dt>Formato</dt>
        <dd>{{ course.modality }}</dd>
      </div>
      <div>
        <dt>Duração</dt>
        <dd>{{ course.duration }}</dd>
      </div>
    </dl>
    <div class="af-course-card__actions">
      <button type="button" class="af-course-card__more" @click="showDetails">Saber mais</button>
      <a class="af-course-card__cta" :href="whatsappUrl" target="_blank" rel="noopener noreferrer">Pedir informações</a>
    </div>

    <dialog v-if="open" ref="dialog" class="af-course-modal" aria-labelledby="course-modal-title" @click.self="closeDetails">
      <div class="af-course-modal__header">
        <h2 id="course-modal-title" class="af-course-modal__title">{{ course.title }}</h2>
        <button type="button" class="af-course-modal__close" @click="closeDetails">Fechar</button>
      </div>
      <div class="af-course-modal__body">
        <dl class="af-course-detail__facts">
          <div><dt>Área</dt><dd>{{ course.area }}</dd></div>
          <div><dt>Duração</dt><dd>{{ course.duration }}</dd></div>
          <div><dt>Formato</dt><dd>{{ course.modality }}</dd></div>
          <div><dt>Investimento</dt><dd>{{ course.price }}</dd></div>
          <div v-if="course.location"><dt>Local</dt><dd>{{ course.location }}</dd></div>
          <div v-if="course.audience"><dt>Público-alvo</dt><dd>{{ course.audience }}</dd></div>
        </dl>
        <h4>Detalhes do curso</h4>
        <p>{{ course.description }}</p>
        <ul v-if="course.bullets">
          <li v-for="bullet in course.bullets" :key="bullet">{{ bullet }}</li>
        </ul>
      </div>
      <div class="af-course-modal__footer">
        <div class="af-course-card__detail-actions">
          <a class="af-course-card__cta" :href="whatsappUrl" target="_blank" rel="noopener noreferrer">Pedir informações pelo WhatsApp</a>
        </div>
      </div>
    </dialog>
  </article>
</template>
