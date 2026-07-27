<script setup>
import { ref, onMounted } from 'vue'

const now = ref(new Date())
let timer

onMounted(() => {
  timer = setInterval(() => (now.value = new Date()), 1000)
})

</script>

<template lang="pug">
.about-page
  h1 About Aphrodite
  p This is a freshly created page. The current local time is:
  p.time {{ now.toLocaleString() }}
  p
    a(href="/") Back to Home
</template>

<style scoped lang="stylus">
.about-page
  display flex
  flex-direction column
  align-items center
  justify-content center
  height 100%
  color #fff
  gap 12px
  h1
    font-size 28px
  .time
    font-family monospace
    background rgba(255,255,255,.08)
    padding 6px 10px
    border-radius 6px
  a
    color #8ab4f8
    text-decoration none
    &:hover
      text-decoration underline
</style>
