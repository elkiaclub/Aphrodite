<script setup lang="ts">
import { NFlex, NTag } from 'naive-ui'
import Seasons from '../components/Seasons.vue'
</script>

<template lang="pug">
.landmarks
  .glow.glow--top(aria-hidden="true")
  .glow.glow--bottom(aria-hidden="true")

  nav.nav(aria-label="Main navigation")
    RouterLink.brand(to="/" aria-label="Elkia home")
      img.brand__mark(src="../assets/logo_without_text.svg" alt="")
      span ELKIA
    NTag.nav__tag(size="small" :bordered="false" round) WORLD ARCHIVE

  main.content
    Seasons.seasons-view

  NFlex.footer(justify="space-between" align="center")
    p Nine seasons and counting.
</template>

<style scoped lang="stylus">
.landmarks
  --ink #f4f1e8
  --muted #a7aaa5
  --line rgba(255, 255, 255, .1)
  --lime #c8ff5a
  position relative
  width 100%
  min-height 100svh
  overflow-x clip
  color var(--ink)
  background #1b1b1e
  font-family Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif

.glow
  position absolute
  width 38rem
  height 38rem
  border-radius 50%
  filter blur(120px)
  pointer-events none
  opacity .13

.glow--top
  top -22rem
  right -8rem
  background var(--lime)

.glow--bottom
  top 48rem
  left -24rem
  background #e1844d

.nav, .content, .footer
  position relative
  z-index 1
  width calc(100% - 48px)
  max-width 1180px
  margin-inline auto

.nav
  min-height 84px
  display grid
  grid-template-columns 1fr auto 1fr
  align-items center
  border-bottom 1px solid var(--line)

.brand
  display inline-flex
  align-items center
  justify-self start
  gap 10px
  color var(--ink)
  font-size 14px
  font-weight 800
  letter-spacing .18em
  text-decoration none

.brand__mark
  width 25px
  height 25px

.nav__link
  color var(--muted)
  font-size 13px
  text-decoration none
  transition color .2s ease

.nav__link:hover
  color var(--ink)

.nav__tag
  justify-self end
  color #10130d
  background var(--lime)
  font-size 9px
  font-weight 800
  letter-spacing .12em

.hero
  padding 104px 0 86px

.eyebrow
  margin 0 0 18px
  color var(--lime)
  font-size 11px
  font-weight 750
  letter-spacing .2em

.hero__title
  max-width 950px
  margin 0
  color var(--ink)
  font-size clamp(58px, 8.4vw, 108px)
  font-weight 600
  line-height .9
  letter-spacing -.07em

.hero__title span
  color var(--lime)

.hero__details
  margin-top 42px

.hero__copy
  max-width 610px
  color #c3c4bf
  font-size clamp(18px, 2vw, 23px)
  line-height 1.55

.hero__aside
  flex 0 1 340px
  max-width 340px
  color var(--muted)
  font-size 13px
  line-height 1.65

.archive-rule
  display flex
  justify-content space-between
  padding 17px 0
  border-top 1px solid var(--line)
  border-bottom 1px solid var(--line)
  color #747972
  font-family ui-monospace, monospace
  font-size 10px
  letter-spacing .14em

.seasons-view
  margin 0
  padding 108px 0 0

.seasons-view :deep(#seasons-heading)
  margin 0
  color var(--ink)
  font-size clamp(36px, 5vw, 58px)
  font-weight 550
  line-height 1
  letter-spacing -.045em

.seasons-view :deep(.seasons__intro)
  max-width 650px
  margin 20px 0 46px
  color var(--muted)
  line-height 1.7

.seasons-view :deep(.seasons__grid)
  display grid
  grid-template-columns repeat(3, 1fr)
  gap 0
  border-top 1px solid var(--line)
  border-left 1px solid var(--line)

.seasons-view :deep(.season-card)
  min-height 260px
  box-sizing border-box
  padding 30px
  gap 13px
  border 0
  border-right 1px solid var(--line)
  border-bottom 1px solid var(--line)
  border-radius 0
  color var(--ink)
  background rgba(255, 255, 255, .018)
  transition transform .2s ease, background .2s ease

.seasons-view :deep(.season-card:hover)
  z-index 1
  transform translateY(-4px)
  border-color var(--line)
  background rgba(200, 255, 90, .055)

.seasons-view :deep(.season-card:focus-visible)
  outline 2px solid var(--lime)
  outline-offset -2px

.seasons-view :deep(.season-card__title)
  color var(--ink)
  font-size 25px
  font-weight 550

.seasons-view :deep(.season-card__status)
  color #10130d
  background var(--lime)
  font-size 9px
  font-weight 800
  letter-spacing .1em
  text-transform uppercase

.seasons-view :deep(.season-card__dates)
  color var(--lime)
  font-family ui-monospace, monospace
  font-size 10px
  letter-spacing .05em

.seasons-view :deep(.season-card__description)
  color var(--muted)
  font-size 13px
  line-height 1.65

.seasons-view :deep(.season-card__link)
  color #c9cbc6
  font-size 12px
  letter-spacing .04em

.footer
  margin-top 120px
  padding 32px 0 46px
  border-top 1px solid var(--line)
  color #777c76
  font-size 12px

@media (max-width: 800px)
  .nav, .content, .footer
    width calc(100% - 32px)

  .nav
    grid-template-columns 1fr auto

  .nav__link
    display none

  .hero
    padding 76px 0 68px

  .hero__details
    align-items flex-start !important
    flex-direction column !important

  .hero__aside
    flex-basis auto

  .seasons-view
    padding-top 76px

  .seasons-view :deep(.seasons__grid)
    grid-template-columns repeat(2, 1fr)

@media (max-width: 520px)
  .hero__title
    font-size 54px

  .seasons-view :deep(.seasons__grid)
    grid-template-columns 1fr

  .footer
    align-items flex-start !important
    flex-direction column !important
    gap 14px

@media (prefers-reduced-motion: reduce)
  .seasons-view :deep(.season-card)
    transition none
</style>
