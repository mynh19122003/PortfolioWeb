<script setup lang="ts">
import profile from '~/portfolio.config'
const colorMode = useColorMode()
const animated = useState('animations-enabled', () => true)
onMounted(() => { animated.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches })
</script>

<template>
  <div class="site-shell">
    <ClientOnly>
      <FloatingLines :lines-gradient="['#ffb3ba', '#ffdfba', '#ffffba', '#baffc9', '#bae1ff', '#d4baff', '#ffb3e6']"
        :line-count="8" :line-distance="8" :animation-speed="animated ? 0.65 : 0"
        :interactive="animated" :bend-radius="8" :bend-strength="-2" />
    </ClientOnly>
    <a class="skip-link" href="#main">Đến nội dung chính</a>
    <nav class="navigation wrap" aria-label="Điều hướng chính">
      <NuxtLink to="/" class="wordmark">{{ profile.brand }}</NuxtLink>
      <div class="nav-actions">
        <NuxtLink to="/me/repos" class="nav-projects">Dự án</NuxtLink>
        <NuxtLink to="/me/contact" class="nav-contact">Liên hệ <Icon name="heroicons:arrow-up-right" /></NuxtLink>
        <button class="icon-button" :title="animated ? 'Dừng hiệu ứng' : 'Bật hiệu ứng'" :aria-label="animated ? 'Dừng hiệu ứng' : 'Bật hiệu ứng'" :aria-pressed="animated" @click="animated = !animated">
          <Icon :name="animated ? 'heroicons:pause' : 'heroicons:play'" />
        </button>
        <ClientOnly>
          <button class="icon-button" title="Đổi giao diện sáng / tối" aria-label="Đổi giao diện sáng / tối" @click="colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'">
            <Icon :name="colorMode.value === 'dark' ? 'heroicons:sun' : 'heroicons:moon'" />
          </button>
        </ClientOnly>
      </div>
    </nav>
    <main id="main"><NuxtPage /></main>
    <footer class="site-footer">
      <div class="wrap footer-content">
        <div><NuxtLink to="/" class="footer-name">{{ profile.name }}</NuxtLink><p>{{ profile.location }} <span class="footer-dot">/</span> {{ profile.role }}</p></div>
        <div class="footer-links"><a v-for="social in profile.socials.filter(s => s.url)" :key="social.label" :href="social.url" target="_blank" rel="noopener noreferrer" :aria-label="social.label" :title="social.label"><Icon :name="social.icon" /></a><a v-if="profile.email" :href="'mailto:' + profile.email" aria-label="Email" title="Email"><Icon name="heroicons:envelope" /></a></div>
        <p class="copyright">© {{ new Date().getFullYear() }} {{ profile.name }}</p>
      </div>
    </footer>
  </div>
</template>
