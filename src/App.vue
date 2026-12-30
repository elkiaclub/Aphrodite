<template lang="pug">
  router-view
</template>

<script setup lang="ts">

</script>

<style lang="stylus">
@import './styles/media'
html
  height 100%
  box-sizing border-box
  font-family 'Trebuchet MS', 'Segoe UI', sans-serif
*
  margin 0
  padding 0
*, *:before, *:after
  box-sizing border-box
html, body
  min-height 100%
  display block
#app
  min-height 100svh
  height auto
  width 100%
  position relative
  z-index 2
  animation fadeIn ease-in-out .8s
@keyframes fadeIn
  from
    opacity 0
  to
    opacity 1
@keyframes fadeInMap
  from
    opacity 0
    filter: blur(22.2px)
  to
    opacity 1
    filter: blur(0)

@keyframes growInVignette
  from
    box-shadow: 0 0 100vmin 100vmin rgba(27, 27, 30 ,1) inset
  to
    box-shadow: 0 0 15vmin 15vmin rgba(27, 27, 30, 0.5) inset
*
  &::selection
    background #a9e8ef
</style>

<style src="./styles/aero.css"></style>
