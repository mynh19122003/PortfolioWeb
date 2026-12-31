<script setup lang="ts">
import profile from '~/portfolio.config'
const allSkills = [...profile.skills, ...profile.tools]
const featuredProjects = profile.featuredProjects.flatMap(name =>
  profile.projects.filter(project => project.name === name),
)
const animated = useState('animations-enabled', () => true)
const links = [
  { title: 'Về mình', path: '/me/about', icon: 'heroicons:user', note: 'Một chút giới thiệu' },
  { title: 'Dự án', path: '/me/repos', icon: 'mdi:github', note: 'Những gì mình làm' },
  { title: 'Liên hệ', path: '/me/contact', icon: 'heroicons:at-symbol', note: 'Bắt đầu trò chuyện' },
  { title: 'Hành trình', path: '/me/jobs', icon: 'heroicons:briefcase', note: 'Học tập & công việc' },
]
useHead({ title: profile.name + ' | Portfolio' })
</script>

<template>
  <div>
    <section class="hero wrap">
      <div class="hero-layout">
        <div class="tile-column left-tiles">
          <NuxtLink v-for="link in links.slice(0, 2)" :key="link.path" :to="link.path" class="nav-tile">
            <Icon :name="link.icon" /><span>{{ link.title }}</span><small>{{ link.note }}</small>
          </NuxtLink>
        </div>
        <header class="hero-content">
          <div class="availability"><span />{{ profile.status }}</div>
          <img v-if="profile.avatar" :src="profile.avatar" :alt="profile.name" class="avatar" />
          <p class="greeting">{{ profile.greeting }}</p>
          <h1>{{ profile.name }}<span class="name-dot">.</span></h1>
          <p class="hero-role">{{ profile.role }}</p>
          <p class="hero-description">{{ profile.description }}</p>
          <div class="hero-actions"><NuxtLink to="/me/repos" class="primary-link">Xem dự án <Icon name="heroicons:arrow-up-right" /></NuxtLink><span class="document-downloads">
        <a v-if="profile.cv" :href="profile.cv" download class="secondary-link"><Icon name="heroicons:arrow-down-tray" /> Tải CV</a>
        <a v-if="profile.coverLetter" :href="profile.coverLetter" download class="secondary-link"><Icon name="heroicons:arrow-down-tray" /> Tải Cover Letter</a>
      </span></div>
          <div class="skill-group">
            <p>CÔNG NGHỆ & CÔNG CỤ</p>
            <div class="skills-marquee" tabindex="0" role="region" aria-label="Kỹ năng và công cụ">
              <div class="skills-track" :class="{ 'is-paused': !animated }" :style="{ animationDuration: `${allSkills.length * 1.6}s` }">
                <div v-for="copy in 2" :key="copy" class="skills-set" :aria-hidden="copy === 2 ? 'true' : undefined">
                  <span v-for="skill in allSkills" :key="skill.name" class="skill-item" :title="skill.name">
                    <Icon :name="skill.icon" /><span class="sr-only">{{ skill.name }}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>
        <div class="tile-column right-tiles">
          <NuxtLink v-for="link in links.slice(2)" :key="link.path" :to="link.path" class="nav-tile">
            <Icon :name="link.icon" /><span>{{ link.title }}</span><small>{{ link.note }}</small>
          </NuxtLink>
        </div>
      </div>
      <div class="mobile-tiles"><NuxtLink v-for="link in links" :key="link.path" :to="link.path" class="nav-tile"><Icon :name="link.icon" /><span>{{ link.title }}</span></NuxtLink></div>
      <a href="#selected-work" class="scroll-cue"><span>KHÁM PHÁ THÊM</span><Icon name="heroicons:arrow-down" /></a>
    </section>
    <section id="selected-work" class="work-section">
      <div class="wrap"><div class="section-heading"><div><p class="eyebrow">ĐƯỢC CHỌN LỌC</p><h2>Dự án nổi bật</h2></div><NuxtLink to="/me/repos" class="text-link">Tất cả dự án <Icon name="heroicons:arrow-right" /></NuxtLink></div><ProjectList :projects="featuredProjects" /></div>
    </section>
  </div>
</template>

<style scoped>
.mobile-tiles {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.hero-content {
  width: 100%;
}
.skills-marquee {
  width: 100%;
  overflow: hidden;
  mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
}
.skills-marquee:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}
.skills-track {
  display: flex;
  width: max-content;
  animation: skills-scroll linear infinite;
}
.skills-set {
  display: flex;
  flex-shrink: 0;
  align-items: center;
}
.skill-item {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 52px;
  width: 52px;
  height: 46px;
  font-size: 30px;
}
.skills-marquee:hover .skills-track,
.skills-marquee:focus-within .skills-track,
.skills-track.is-paused {
  animation-play-state: paused;
}
.skills-marquee:focus-within {
  overflow-x: auto;
}
@keyframes skills-scroll {
  to { transform: translateX(-50%); }
}
@media (prefers-reduced-motion: reduce) {
  .skills-marquee { overflow-x: auto; }
  .skills-set[aria-hidden='true'] { display: none; }
}
</style>
