<script setup lang="ts">
import { computed } from 'vue'
import { seasons } from '../assets/seasons'

interface SeasonSummary {
  name: string
  description?: string
  date?: { start?: string; end?: string }
}

const currentSeason = seasons.at(-1)
const displaySeasons = computed(() => [...seasons].reverse())
const seasonSlug = (season: SeasonSummary) => season.name.toLowerCase().replace(/\s+/g, '-')

const seasonDates = (season: SeasonSummary) => {
  if (!season.date) return 'Dates unavailable'
  if (season.date.start && season.date.end) return `${season.date.start} – ${season.date.end}`
  if (season.date.start) return `Started ${season.date.start}`
  return `Ended ${season.date.end}`
}
</script>

<template lang="pug">
section.seasons(aria-labelledby="seasons-heading")
  p.seasons__eyebrow A LITTLE PIECE OF ELKIA HISTORY
  h2#seasons-heading Seasons
  p.seasons__intro When the server map is reset, a season ends and its world download is published. Browse the current and previous seasons below.
  .seasons__grid
    RouterLink.season-card(
      v-for="season in displaySeasons"
      :key="season.name"
      :to="{ name: 'season', params: { season: seasonSlug(season) } }"
    )
      .season-card__header
        h3.season-card__title {{ season.name }}
        span.season-card__status(v-if="season === currentSeason") Current
      p.season-card__dates {{ seasonDates(season) }}
      p.season-card__description(v-if="season.description") {{ season.description }}
      span.season-card__link View season →
</template>

<style scoped lang="stylus">
.seasons
  margin 48px auto
  text-align left

.seasons__intro
  margin 8px 0 24px
  line-height 1.6

.seasons__grid
  display grid
  grid-template-columns repeat(auto-fit, minmax(230px, 1fr))
  gap 16px

.season-card
  display flex
  flex-direction column
  gap 10px
  padding 20px
  color inherit
  text-decoration none
  border 1px solid rgba(127, 127, 127, .35)
  border-radius 12px
  transition transform .2s ease, border-color .2s ease

  &:hover
    transform translateY(-2px)
    border-color currentColor

  &:focus-visible
    outline 2px solid currentColor
    outline-offset 3px

.season-card__header
  display flex
  align-items center
  justify-content space-between
  gap 12px

.season-card__title
  margin 0

.season-card__status
  padding 3px 8px
  border-radius 999px
  font-size .75rem
  background rgba(80, 180, 110, .2)

.season-card__dates, .season-card__description
  line-height 1.5

.season-card__link
  margin-top auto
  font-weight 600
</style>
