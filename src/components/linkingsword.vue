<script setup lang="ts">
// A fun little sword that swings and links you somewhere
const link = 'https://elkia.club'
</script>

<template lang="pug">
.a-fun-sword
  a.sword-link(:href="link" target="_blank" rel="noopener noreferrer" title="Swing to elkia.club")
    span.emoji 🗡️
    span.text Swing!
</template>

<style scoped lang="stylus">
@keyframes swing
  0%
    transform rotate(0deg)
  25%
    transform rotate(15deg)
  50%
    transform rotate(0deg)
  75%
    transform rotate(-15deg)
  100%
    transform rotate(0deg)

.a-fun-sword
  display flex
  align-items center
  justify-content center
  padding 16px

.sword-link
  display inline-flex
  align-items center
  gap 8px
  padding 12px 16px
  border 1px solid rgba(255,255,255,0.2)
  border-radius 12px
  text-decoration none
  color #fff
  background rgba(27,27,30,0.6)
  transition transform .15s ease, background .2s ease, box-shadow .2s ease
  will-change transform
  &:hover
    transform translateY(-2px)
    background rgba(27,27,30,0.8)
    box-shadow 0 4px 14px rgba(0,0,0,0.3)
    .emoji
      animation swing .6s ease-in-out infinite
  &:active
    transform translateY(0)

.emoji
  font-size 24px

.text
  font-size 16px
</style>
