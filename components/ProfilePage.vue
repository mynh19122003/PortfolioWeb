<script setup lang="ts">
import profile from '~/portfolio.config'
const props = defineProps<{ section: 'about' | 'projects' | 'experience' | 'contact' }>()
const titles = { about: 'Về mình', projects: 'Dự án', experience: 'Hành trình', contact: 'Liên hệ' }
const descriptions = { about: 'Mình thích tìm hiểu khách hàng cần gì và giúp họ dùng sản phẩm dễ dàng hơn.', projects: 'Chín dự án trong CV của mình, theo mốc cập nhật.', experience: 'Từ phát triển phần mềm đến tư vấn dịch vụ và lắp đặt camera.', contact: 'Một ý tưởng hay thường bắt đầu từ một lời chào.' }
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
    <template v-if="section === 'projects'">
      <ProjectList :projects="profile.projects" />
      <details class="archive">
        <summary>Các dự án khác ({{ profile.otherProjects.length }})</summary>
        <ProjectList :projects="profile.otherProjects" />
      </details>
    </template>
    <div v-else-if="section === 'about'" class="about-content"><img v-if="profile.avatar" :src="profile.avatar" :alt="profile.name" class="about-avatar" /><div><p v-for="paragraph in profile.about" :key="paragraph">{{ paragraph }}</p><span class="document-downloads">
        <a v-if="profile.cv" :href="profile.cv" download class="secondary-link"><Icon name="heroicons:arrow-down-tray" /> Tải CV</a>
        <a v-if="profile.coverLetter" :href="profile.coverLetter" download class="secondary-link"><Icon name="heroicons:arrow-down-tray" /> Tải Cover Letter</a>
      </span><h2>Kỹ năng & công cụ</h2><div class="about-skills"><span v-for="skill in [...profile.skills, ...profile.tools]" :key="skill.name"><Icon :name="skill.icon" />{{ skill.name }}</span></div></div></div>
    <div v-else-if="section === 'experience'" class="timeline">
      <h2 class="eyebrow">Dự án cá nhân</h2>
      <article>
        <p class="period">10/2025 – 12/2026</p>
        <div>
          <h2>Phát triển web và ứng dụng di động</h2>
          <p>Mình xây dựng Tôm Cá Khoẻ để hỗ trợ người nuôi tra cứu bệnh qua ảnh. Với ASCEND, mình tập trung vào giao diện đặt dịch vụ và trò chuyện trực tuyến giữa khách hàng với nhân viên.</p>
          <NuxtLink class="text-link" to="/me/repos">Xem các dự án và mã nguồn <Icon name="heroicons:arrow-right" /></NuxtLink>
        </div>
      </article>
      <h2 class="eyebrow">Kinh nghiệm làm việc</h2>
      <article v-for="item in profile.experience" :key="item.company">
        <p class="period">{{ item.period }}</p>
        <div><h2>{{ item.role }}</h2><h3>{{ item.company }}</h3><p>{{ item.description }}</p></div>
      </article>
      <h2 class="eyebrow">Học vấn</h2>
      <article v-for="item in profile.education" :key="item.company">
        <p class="period">{{ item.period }}</p>
        <div><h2>{{ item.role }}</h2><h3>{{ item.company }}</h3></div>
      </article>
    </div>
    <div v-else class="contact-content"><p class="contact-status"><span class="status-dot" />{{ profile.status }}</p><div v-if="profile.email" class="email-row"><a :href="'mailto:' + profile.email">{{ profile.email }}</a><button class="icon-button" title="Sao chép email" aria-label="Sao chép email" @click="copyEmail"><Icon :name="copied ? 'heroicons:check' : 'heroicons:clipboard-document'" /></button></div><p v-else class="empty-state">Thông tin liên hệ đang được cập nhật.</p><p aria-live="polite">{{ copied ? 'Đã sao chép email.' : copyError ? 'Không thể sao chép. Bạn có thể chọn địa chỉ email để gửi thư.' : '' }}</p><div class="social-list"><a v-for="social in profile.socials.filter(s => s.url)" :key="social.label" :href="social.url" target="_blank" rel="noopener noreferrer"><Icon :name="social.icon" />{{ social.label }}<Icon name="heroicons:arrow-up-right" /></a></div><p class="location"><Icon name="heroicons:map-pin" />{{ profile.location }}</p></div>
  </section>
</template>

<style scoped>
.archive { margin-top: 3rem; border-top: 1px solid var(--line); }
.archive summary { cursor: pointer; padding: 1.5rem 0; color: var(--accent); }
.timeline > .eyebrow { font-size: 14px; margin: 1.5rem 0 1rem; color: var(--accent); }
.timeline .text-link { margin-top: 1rem; }
.timeline h2 + p { margin-top: .75rem; }
</style>
