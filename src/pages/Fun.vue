<script setup>
import LinkingSword from '../components/linkingsword.vue'
</script>

<template lang="pug">
.fun-page
  h1 Fun Zone
  p Have some fun with this swinging sword:
  LinkingSword
  p
    a(href="#/") Back to Home
</template>

<style scoped lang="stylus">
.fun-page
  display flex
  flex-direction column
  align-items center
  justify-content center
  height 100%
  color #fff
  gap 12px
  h1
    font-size 28px
  p
    opacity .9
    a
      color #8ab4f8
      text-decoration none
      &:hover
        text-decoration underline
</style>
