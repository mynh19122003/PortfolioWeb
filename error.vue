<script setup lang="ts">
defineProps<{ error: { statusCode: number } }>()
</script>
<template><main style="padding: 15vh 24px; text-align: center; font-family: sans-serif"><h1>{{ error.statusCode }}</h1><p>Không tìm thấy trang bạn đang tìm.</p><a href="/">Về trang chủ</a></main></template>
