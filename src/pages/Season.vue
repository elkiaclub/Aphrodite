<script setup lang="ts">
import { computed } from 'vue'
import { NFlex, NTag } from 'naive-ui'
import { useRoute } from 'vue-router'
import { seasons } from '../assets/seasons'

interface SeasonLocation {
  ign: string
  x: number
  y: number
  z: number
}

interface Season {
  name: string
  description?: string
  date?: { start?: string; end?: string }
  worldDownloadUrl?: string
  locations?: SeasonLocation[]
}

const route = useRoute()
const seasonSlug = (item: Season) => item.name.toLowerCase().replace(/\s+/g, '-')
const season = computed(() => seasons.find((item) => seasonSlug(item) === route.params.season))
const currentSeason = seasons.at(-1)
const isCurrentSeason = computed(() => season.value === currentSeason)

const dateRange = computed(() => {
  if (!season.value?.date) return 'Dates unavailable'

  const { start, end } = season.value.date
  if (start && end) return `${start} – ${end}`
  if (start) return `Started ${start}`
  return `Ended ${end}`
})
</script>

<template lang="pug">
.season-page
  .glow.glow--top(aria-hidden="true")
  .glow.glow--bottom(aria-hidden="true")

  nav.nav(aria-label="Main navigation")
    RouterLink.brand(to="/" aria-label="Elkia home")
      img.brand__mark(src="../assets/logo_without_text.svg" alt="")
      span ELKIA
    RouterLink.nav__link(:to="{ name: 'seasons' }") All seasons
    NTag.nav__tag(size="small" :bordered="false" round) WORLD ARCHIVE

  main.content
    article.season(v-if="season")
      header.season__hero
        NFlex.season__meta(:size="12" align="center")
          p.eyebrow ELKIA MINECRAFT
          NTag.current-tag(v-if="isCurrentSeason" size="small" :bordered="false" round) CURRENT
        h1.season__title {{ season.name }}
        NFlex.season__summary(:size="32" align="flex-end" justify="space-between" :wrap="false")
          p.season__dates {{ dateRange }}
          p.season__description(v-if="season.description") {{ season.description }}

      .season__rule
        span WORLD RECORD
        span {{ season.locations?.length ?? 0 }} LANDMARKS

      section.download-card(v-if="season.worldDownloadUrl" aria-labelledby="download-heading")
        .download-card__number 01
        p.section-label PRESERVED WORLD
        h2#download-heading Download the map
        p Explore a copy of the world exactly as it stood at the end of this season.
        a.download-button(:href="season.worldDownloadUrl" target="_blank" rel="noopener noreferrer")
          span Download world
          span ↗

      section.locations-section(v-if="season.locations?.length" aria-labelledby="locations-heading")
        NFlex.section-heading(:size="32" align="flex-end" justify="space-between" :wrap="false")
          div
            p.section-label COMMUNITY LANDMARKS
            h2#locations-heading Places worth finding
          p Coordinates preserved by the players who explored, settled, and built this world.

        NFlex.locations(:size="0" wrap)
          article.location(v-for="(location, index) in season.locations" :key="`${location.ign}-${location.x}-${location.z}`")
            NFlex.location__header(justify="space-between" align="center")
              h3.location__name {{ location.ign }}
              span.location__index {{ String(index + 1).padStart(2, '0') }}
            dl.location__coordinates
              div
                dt X
                dd {{ location.x }}
              div
                dt Y
                dd {{ location.y }}
              div
                dt Z
                dd {{ location.z }}

      .season__empty(v-if="!season.worldDownloadUrl && !season.locations?.length")
        p.section-label THE STORY CONTINUES
        h2 Still being written.
        p More details and the world download will be published when this season ends.

    section.season-not-found(v-else)
      p.eyebrow LOST COORDINATES
      h1 Season not found.
      p The requested season does not exist in the Elkia archive.
      RouterLink.download-button(:to="{ name: 'seasons' }") Return to all seasons

  NFlex.footer(justify="space-between" align="center")
    RouterLink.brand(to="/")
      img.brand__mark(src="../assets/logo_without_text.svg" alt="")
      span ELKIA
    RouterLink.footer__link(:to="{ name: 'seasons' }") ← Back to the archive
</template>

<style scoped lang="stylus">
.season-page
  --ink #f4f1e8
  --muted #a7aaa5
  --line rgba(255, 255, 255, .1)
  --lime #c8ff5a
  position relative
  width 100%
  min-height 100svh
  overflow-x clip
  color var(--ink)
  background #0b0d0c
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
  top 52rem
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

.nav__link, .footer__link
  color var(--muted)
  font-size 13px
  text-decoration none
  transition color .2s ease

.nav__link:hover, .footer__link:hover
  color var(--ink)

.nav__tag, .current-tag
  color #10130d
  background var(--lime)
  font-size 9px
  font-weight 800
  letter-spacing .12em

.nav__tag
  justify-self end

.season__hero
  padding 104px 0 88px

.season__meta
  margin-bottom 18px

.eyebrow, .section-label
  margin 0
  color var(--lime)
  font-size 11px
  font-weight 750
  letter-spacing .2em

.season__title
  margin 0
  color var(--ink)
  font-size clamp(72px, 13vw, 164px)
  font-weight 600
  line-height .82
  letter-spacing -.075em

.season__summary
  margin-top 52px

.season__dates
  color var(--lime)
  font-family ui-monospace, monospace
  font-size 12px
  letter-spacing .08em

.season__description
  flex 0 1 480px
  max-width 480px
  color #c3c4bf
  font-size 18px
  line-height 1.6

.season__rule
  display flex
  justify-content space-between
  padding 17px 0
  border-top 1px solid var(--line)
  border-bottom 1px solid var(--line)
  color #747972
  font-family ui-monospace, monospace
  font-size 10px
  letter-spacing .14em

.download-card
  position relative
  margin-top 88px
  padding 48px
  border 1px solid var(--line)
  background linear-gradient(135deg, rgba(255,255,255,.055), rgba(255,255,255,.015))

.download-card__number
  position absolute
  top 48px
  right 48px
  color #555a53
  font-family ui-monospace, monospace
  font-size 12px

.download-card h2, .locations-section h2, .season__empty h2, .season-not-found h1
  margin 18px 0 0
  color var(--ink)
  font-size clamp(36px, 5vw, 58px)
  font-weight 550
  line-height 1
  letter-spacing -.045em

.download-card > p:not(.section-label), .season__empty > p:last-child, .season-not-found > p
  max-width 560px
  margin-top 20px
  color var(--muted)
  line-height 1.7

.download-button
  width fit-content
  display flex
  justify-content space-between
  gap 48px
  margin-top 30px
  padding 15px 18px
  border 1px solid var(--lime)
  border-radius 4px
  color #10130d
  background var(--lime)
  font-size 13px
  font-weight 750
  text-decoration none
  transition transform .2s ease

.download-button:hover
  transform translateY(-2px)

.locations-section
  padding-top 120px

.section-heading
  margin-bottom 44px

.section-heading > p
  flex 0 1 440px
  max-width 440px
  color var(--muted)
  line-height 1.7

.locations
  border-top 1px solid var(--line)
  border-left 1px solid var(--line)

.location
  flex 0 0 33.3333%
  min-height 180px
  box-sizing border-box
  padding 28px
  border-right 1px solid var(--line)
  border-bottom 1px solid var(--line)
  background rgba(255, 255, 255, .018)

.location__name
  margin 0
  color var(--ink)
  font-size 21px
  font-weight 550

.location__index
  color #555a53
  font-family ui-monospace, monospace
  font-size 10px

.location__coordinates
  display flex
  gap 22px
  margin-top 44px

.location__coordinates div
  display flex
  gap 6px

.location__coordinates dt
  color var(--lime)
  font-size 10px
  font-weight 800

.location__coordinates dd
  margin 0
  color var(--muted)
  font-family ui-monospace, monospace
  font-size 12px

.season__empty, .season-not-found
  margin-top 88px
  padding 48px
  border 1px solid var(--line)

.season-not-found
  min-height 55svh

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

  .season__hero
    padding 76px 0 68px

  .season__summary, .section-heading
    align-items flex-start !important
    flex-direction column !important

  .season__description
    flex-basis auto

  .download-card
    padding 32px

  .download-card__number
    top 32px
    right 32px

  .locations-section
    padding-top 88px

  .location
    flex-basis 50%

@media (max-width: 520px)
  .season__title
    font-size 68px

  .location
    flex-basis 100%

  .footer
    align-items flex-start !important
    flex-direction column !important
    gap 14px

@media (prefers-reduced-motion: reduce)
  .download-button
    transition none
</style>
