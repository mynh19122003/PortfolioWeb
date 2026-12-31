<script setup lang="ts">
import profile from '~/portfolio.config'
const props = defineProps<{ section: 'about' | 'projects' | 'experience' | 'contact' }>()
const titles = { about: 'Về mình', projects: 'Dự án', experience: 'Hành trình', contact: 'Liên hệ' }
const descriptions = { about: 'Con người phía sau những dòng code.', projects: 'Những ý tưởng mình đã và đang thực hiện.', experience: 'Những dấu mốc trên chặng đường phát triển.', contact: 'Một ý tưởng hay thường bắt đầu từ một lời chào.' }
useHead(() => ({ title: titles[props.section] + ' | ' + profile.name }))
const copied = ref(false)
const copyError = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | undefined
async function copyEmail() {
  try { await navigator.clipboard.writeText(profile.email); copied.value = true; copyError.value = false; clearTimeout(copyTimer); copyTimer = setTimeout(() => copied.value = false, 2500) }
  catch { copyError.value = true }
}
onBeforeUnmount(() => clearTimeout(copyTimer))
</script>
<template>
  <section class="detail-page wrap">
    <NuxtLink to="/" class="back-link"><Icon name="heroicons:arrow-left" /> Trang chủ</NuxtLink>
    <header class="detail-heading"><p class="eyebrow">PORTFOLIO / {{ profile.brand }}</p><h1>{{ titles[section] }}</h1><p>{{ descriptions[section] }}</p></header>
    <ProjectList v-if="section === 'projects'" :projects="profile.projects" />
    <div v-else-if="section === 'about'" class="about-content"><img v-if="profile.avatar" :src="profile.avatar" :alt="profile.name" class="about-avatar" /><div><p v-for="paragraph in profile.about" :key="paragraph">{{ paragraph }}</p><a v-if="profile.cv" :href="profile.cv" download class="primary-link"><Icon name="heroicons:arrow-down-tray" /> Tải CV</a><h2>Kỹ năng & công cụ</h2><div class="about-skills"><span v-for="skill in [...profile.skills, ...profile.tools]" :key="skill.name"><Icon :name="skill.icon" />{{ skill.name }}</span></div></div></div>
    <div v-else-if="section === 'experience'" class="timeline"><article v-for="item in profile.experience" :key="item.period + item.role"><p class="period">{{ item.period }}</p><div><h2>{{ item.role }}</h2><h3>{{ item.company }}</h3><p>{{ item.description }}</p></div></article><p v-if="!profile.experience.length" class="empty-state">Hành trình đang được cập nhật.</p></div>
    <div v-else class="contact-content"><p class="contact-status"><span class="status-dot" />{{ profile.status }}</p><div v-if="profile.email" class="email-row"><a :href="'mailto:' + profile.email">{{ profile.email }}</a><button class="icon-button" title="Sao chép email" aria-label="Sao chép email" @click="copyEmail"><Icon :name="copied ? 'heroicons:check' : 'heroicons:clipboard-document'" /></button></div><p v-else class="empty-state">Thông tin liên hệ đang được cập nhật.</p><p aria-live="polite">{{ copied ? 'Đã sao chép email.' : copyError ? 'Không thể sao chép. Bạn có thể chọn địa chỉ email để gửi thư.' : '' }}</p><div class="social-list"><a v-for="social in profile.socials.filter(s => s.url)" :key="social.label" :href="social.url" target="_blank" rel="noopener noreferrer"><Icon :name="social.icon" />{{ social.label }}<Icon name="heroicons:arrow-up-right" /></a></div><p class="location"><Icon name="heroicons:map-pin" />{{ profile.location }}</p></div>
  </section>
</template>
