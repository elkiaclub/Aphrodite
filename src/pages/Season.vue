<script setup lang="ts">
import { computed } from 'vue'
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
const seasonSlug = (season: Season) => season.name.toLowerCase().replace(/\s+/g, '-')

const season = computed(() => seasons.find((item) => seasonSlug(item) === route.params.season))

const dateRange = computed(() => {
  if (!season.value?.date) return 'Dates unavailable'

  const { start, end } = season.value.date
  if (start && end) return `${start} – ${end}`
  if (start) return `Started ${start}`
  return `Ended ${end}`
})
</script>

<template lang="pug">
  main.season-page
    RouterLink.season-page__back(:to="{ name: 'home' }") ← All seasons

    article.season(v-if="season")
      header.season__header
        p.season__eyebrow Elkia Minecraft
        h1.season__title {{ season.name }}
        p.season__dates {{ dateRange }}

      p.season__description(v-if="season.description") {{ season.description }}

      section.season__section(v-if="season.worldDownloadUrl" aria-labelledby="download-heading")
        h2#download-heading World download
        p Download a copy of the world as it was at the end of this season.
        a.season__download(:href="season.worldDownloadUrl" target="_blank" rel="noopener noreferrer") Download world ↗

      section.season__section(v-if="season.locations?.length" aria-labelledby="locations-heading")
        h2#locations-heading Locations
        .locations
          article.location(v-for="location in season.locations" :key="`${location.ign}-${location.x}-${location.z}`")
            h3.location__name {{ location.ign }}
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

      p.season__empty(v-if="!season.worldDownloadUrl && !season.locations?.length") More details will be published when this season ends.

    section.season-not-found(v-else)
      h1 Season not found
      p The requested season does not exist.
</template>

<style scoped lang="stylus">
.season-page
  width min(900px, 100vh)
  margin 0 auto
  padding 40px 0 64px
  text-align left

.season-page__back
  display inline-block
  margin-bottom 36px
  color inherit

.season__header
  padding-bottom 28px
  border-bottom 1px solid rgba(127, 127, 127, .35)

.season__eyebrow
  text-transform uppercase
  letter-spacing .14em
  font-size .75rem

.season__title
  margin 8px 0

.season__dates, .season__description, .season__section p, .season__empty
  line-height 1.6

.season__description
  margin-top 28px

.season__section
  margin-top 36px

  h2
    margin-bottom 8px

.season__download
  display inline-block
  margin-top 16px
  padding 10px 16px
  color inherit
  font-weight 600
  text-decoration none
  border 1px solid currentColor
  border-radius 8px

.locations
  display grid
  grid-template-columns repeat(auto-fit, minmax(190px, 1fr))
  gap 12px
  margin-top 16px

.location
  padding 16px
  border 1px solid rgba(127, 127, 127, .35)
  border-radius 10px

.location__name
  margin 0 0 12px

.location__coordinates
  display flex
  gap 18px

  div
    display flex
    gap 5px

  dt
    font-weight 700

  dd
    margin 0

.season__empty, .season-not-found
  margin-top 36px
</style>
