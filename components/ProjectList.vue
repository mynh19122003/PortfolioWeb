<script setup lang="ts">
defineProps<{ projects: { name: string; period?: string; displayName?: string; coverIcon?: string; description: string; tags: string[]; image: string; url: string; source: string }[] }>()
</script>
<template>
  <div class="project-grid" :class="{ featured: projects.length === 5 }">
    <article v-for="(project, index) in projects" :key="project.name" class="project-item">
      <img v-if="project.image" :src="project.image" :alt="project.displayName || project.name" class="project-image" loading="lazy" />
      <div v-else class="project-art" :class="'art-' + index % 3" aria-hidden="true"><Icon :name="project.coverIcon || ['heroicons:command-line', 'heroicons:squares-2x2', 'heroicons:code-bracket'][index % 3]" /><span>{{ String(index + 1).padStart(2, '0') }}</span></div>
      <div class="project-details"><small v-if="project.period" class="updated">Cập nhật · {{ project.period }}</small><div class="project-tags"><span v-for="tag in project.tags" :key="tag">{{ tag }}</span></div><h3>{{ project.displayName || project.name }}</h3><p v-if="project.description">{{ project.description }}</p><div class="project-links"><a v-if="project.url" :href="project.url" target="_blank" rel="noopener noreferrer">Xem dự án <Icon name="heroicons:arrow-up-right" /></a><a v-if="project.source" :href="project.source" target="_blank" rel="noopener noreferrer">Mã nguồn <Icon name="mdi:github" /></a></div></div>
    </article>
  </div>
</template>

<style scoped>
.project-art > .iconify {
  position: static;
  font-size: 68px;
}
.updated { display:block; color:var(--muted); font-size:12px; margin-bottom:10px; }
@media(min-width:761px) {
  .project-grid.featured { grid-template-columns:repeat(6,minmax(0,1fr)); }
  .project-grid.featured .project-item { grid-column:span 2; }
  .project-grid.featured .project-item:nth-child(-n+2) { grid-column:span 3; }
  .project-grid.featured .project-item:nth-child(-n+2) .project-art { aspect-ratio: 2.4; }
}
</style>
