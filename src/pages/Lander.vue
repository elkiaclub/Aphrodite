<script setup lang="ts">
import { ref } from 'vue'
import {
  NCollapse,
  NCollapseItem,
  NFlex,
  NTag,
} from 'naive-ui'
import heroVideo from '../assets/elkia.club_screenshots.mp4'

const videoReady = ref(false)

const setVideoPlaybackSpeed = (event: Event) => {
  (event.currentTarget as HTMLVideoElement).playbackRate = 0.1
}

const features = [
  'No enderman griefing',
  'Firespread is disabled',
  'Fast carts',
  'One Player Sleep with custom messages',
  'Universal Dyeing',
  'PvP player head drops',
  'Welcome and welcome-back messages',
  'AFK detection after 10 minutes',
  "Silent mobs via the 'Silent' nametag",
  'A separate creative world',
  'Optional custom models resource pack',
]

const recipes = [
  'Fence gates to fences, and back again',
  'Nine bones to three bone blocks',
  'Four bricks, quartz blocks, or chains',
  'Cobwebs from string and a spider eye',
  'Stacked dispensers using a dropper',
  'Four flint to one gravel',
  'Eight logs to four chests',
  'Craftable gilded blackstone',
  'Hoppers using two logs',
  'Uncraft packed and blue ice',
]

const datapacks = [
  { name: 'All Mob Heads', author: 'MLDEG', description: 'Every mob and nearly every variant gets a chance to drop its head, with advancements for collecting them.' },
  { name: 'Armour Statues', author: 'Vanilla Tweaks', description: 'Pose and manipulate armour stands and item frames using an in-game book.' },
  { name: 'Beehive Lore', author: 'Voodoobeard', description: 'See how many bees are inside a hive or nest directly from your inventory.' },
  { name: 'Coordinates HUD', author: 'Vanilla Tweaks', description: 'Toggle coordinates and the current time above your hotbar.' },
  { name: 'Dragon Drops', author: 'Vanilla Tweaks', description: 'The dragon drops an elytra and dragon egg after every fight.' },
  { name: 'Trader Notify', author: 'Voodoobeard', description: 'Notifies the nearest player whenever a wandering trader spawns.' },
  { name: 'Wandering Trades', author: 'Vanilla Tweaks', description: 'Adds a collection of decorative miniblocks to wandering trader offers.' },
]
</script>

<template lang="pug">
.lander
  .glow.glow--top(aria-hidden="true")
  .glow.glow--bottom(aria-hidden="true")

  nav.nav(aria-label="Main navigation")
    a.brand(href="#top" aria-label="Elkia home")
      img.brand__mark(src="../assets/logo_without_text.svg" alt="")
      span ELKIA
    NFlex.nav__links(:size="10" align="center")
      router-link(to="/rules").nav__link Community rules
      router-link(to="/seasons").nav__cta Explore previous seasons

  main#top.content
    header.hero
      .hero__content
        p.eyebrow PRIVATE MINECRAFT COMMUNITY
        h1.hero__title A world built #[span together.]
        p.hero__copy Elkia is an exclusive online gaming club for people from around the globe, with Minecraft at its heart.
        NFlex.hero__actions(:size="12" wrap)
          a.button.button--primary(href="https://discord.gg/DKJwRXQ") Join us on Discord #[span(aria-hidden="true") ↗]
          a.button.button--secondary(href="#server") Explore the server #[span(aria-hidden="true") ↓]
        .hero__welcome
          span.hero__welcome-icon(aria-hidden="true") ✦
          span A little corner of the internet, made for you.
      .hero__art(:class="{ 'hero__art--video-ready': videoReady }")
        .hero__illustration(aria-hidden="true")
          .hero__art-shine
          .hero__sun
          .hero__cloud.hero__cloud--one
          .hero__cloud.hero__cloud--two
          .hero__hill.hero__hill--back
          .hero__hill.hero__hill--front
          .hero__water
          .hero__tree.hero__tree--one
            i
          .hero__tree.hero__tree--two
            i
          .hero__art-label
            span ✦ YOUR WORLD AWAITS
            strong Made to play,#[br] made to belong.
          .hero__bubble.hero__bubble--one
          .hero__bubble.hero__bubble--two
        video.hero__video(
          :src="heroVideo"
          :class="{ 'hero__video--ready': videoReady }"
          aria-hidden="true"
          autoplay
          muted
          loop
          playsinline
          @loadedmetadata="setVideoPlaybackSpeed"
          @loadeddata="videoReady = true"
          @error="videoReady = false"
        )
    section#server.server-card(aria-labelledby="server-title")
      NFlex.server-card__status(:size="9" align="center")
        span.status-dot
        span LIVE NOW
      NFlex.server-card__body(:size="0" :wrap="false")
        .server-card__intro
          p.section-label CURRENT WORLD
          h2#server-title Season 9
          p Live since October 10, 2025 on Minecraft 1.21.10. Resets only happen when the community agrees the time—and the update—are right.
        .server-card__connect
          p.section-label SERVER ADDRESS
          code 135.148.252.139:29622
          p Java Edition · Fabric + Datapacks
      NFlex.server-card__footer(justify="space-between")
        span Previous worlds remain available to download.
        span Community decided · Player focused

    NCollapse.lander-collapse(
      :default-expanded-names="['features', 'datapacks']"
      arrow-placement="right"
    )
      NCollapseItem#features.features(name="features")
        template(#header)
          NFlex.section-heading(:size="32" align="flex-end" justify="space-between" :wrap="false")
            div
              p.eyebrow MADE FOR ELKIA
              h2#features-title Vanilla, thoughtfully expanded.
            p We keep the spirit of Minecraft intact, then smooth the rough edges and add a little more room to play.
        template(#header-extra)
          NTag.collapse-tag(size="small" :bordered="false" round) 21 FEATURES
        NFlex.feature-grid(:size="16" :wrap="false")
          article.feature-panel
            .feature-panel__number 01
            h3 Quality of life
            p.feature-panel__lead Small changes that make the everyday world friendlier.
            ul.check-list
              li(v-for="feature in features" :key="feature") {{ feature }}
          article.feature-panel.feature-panel--warm
            .feature-panel__number 02
            h3 Custom recipes
            p.feature-panel__lead Familiar materials, more useful crafting paths.
            ul.check-list
              li(v-for="recipe in recipes" :key="recipe") {{ recipe }}

      NCollapseItem.datapacks(name="datapacks")
        template(#header)
          NFlex.section-heading.section-heading--compact(:size="32" align="flex-end" justify="space-between" :wrap="false")
            div
              p.eyebrow THE TOOLBOX
              h2#datapacks-title Datapacks in play
            p A curated set of additions from creators we trust.
        template(#header-extra)
          NTag.collapse-tag(size="small" :bordered="false" round) {{ datapacks.length }} PACKS
        NFlex.datapack-grid(:size="0" wrap)
          article.datapack(v-for="pack in datapacks" :key="pack.name")
            NFlex.datapack__top(justify="space-between" :wrap="false")
              h3 {{ pack.name }}
              span ↗
            p.datapack__author by {{ pack.author }}
            p {{ pack.description }}

  NFlex.footer(justify="space-between" align="center")
    a.brand(href="#top")
      img.brand__mark(src="../assets/logo_without_text.svg" alt="")
      span ELKIA
    p Built by the community, for the community.
</template>

<style scoped lang="stylus">
.lander
  --ink #f4f1e8
  --muted #a7aaa5
  --line rgba(255, 255, 255, .1)
  --lime #c8ff5a
  position relative
  width 100%
  min-height 100svh
  overflow-x clip
  overflow-y visible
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
  top 52rem
  left -24rem
  background #e1844d

.nav, .content, .footer
  position relative
  z-index 1
  width calc(100% - 48px)
  max-width 1180px
  margin-inline auto

#top, #server, #features
  scroll-margin-top 24px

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

.nav__link, .nav__cta
  color var(--muted)
  font-size 13px
  text-decoration none
  transition color .2s ease

.nav__links
  justify-self end

.nav__link:hover, .nav__cta:hover
  color var(--ink)

.nav__cta
  justify-self end
  padding 10px 16px
  border 1px solid var(--line)
  border-radius 999px

.hero
  max-width 880px
  padding 112px 0 96px

.eyebrow, .section-label
  margin 0 0 18px
  color var(--lime)
  font-size 11px
  font-weight 750
  letter-spacing .2em

.hero__title
  max-width 820px
  margin 0
  color var(--ink)
  font-size clamp(58px, 8.4vw, 112px)
  font-weight 600
  line-height .9
  letter-spacing -.07em

.hero__title span
  color var(--lime)

.hero__copy
  max-width 630px
  margin 34px 0 0
  color #c3c4bf
  font-size clamp(18px, 2vw, 23px)
  line-height 1.55

.hero__actions
  display flex
  flex-wrap wrap
  gap 12px
  margin-top 36px

.button
  padding 14px 20px
  border 1px solid var(--line)
  border-radius 4px
  color var(--ink)
  font-size 13px
  font-weight 700
  text-decoration none
  transition transform .2s ease, background .2s ease

.button:hover
  transform translateY(-2px)

.button--primary
  border-color var(--lime)
  color #10130d
  background var(--lime)

.button--ghost:hover
  background rgba(255, 255, 255, .06)

.hero__meta
  display flex
  align-items center
  gap 16px
  margin-top 58px
  color var(--muted)
  font-size 13px

.hero__avatars
  display flex

.hero__avatars i
  width 32px
  height 32px
  display grid
  place-items center
  margin-left -7px
  border 2px solid #0b0d0c
  border-radius 50%
  color #11140e
  background var(--lime)
  font-size 9px
  font-style normal
  font-weight 800

.hero__avatars i:nth-child(2)
  background #e8aa73

.hero__avatars i:nth-child(3)
  color var(--ink)
  background #30332f

.server-card
  border 1px solid var(--line)
  background linear-gradient(135deg, rgba(255,255,255,.055), rgba(255,255,255,.015))

.server-card__status
  display flex
  align-items center
  gap 9px
  padding 16px 22px
  border-bottom 1px solid var(--line)
  color var(--lime)
  font-size 10px
  font-weight 800
  letter-spacing .16em

.status-dot
  width 7px
  height 7px
  border-radius 50%
  background var(--lime)
  box-shadow 0 0 16px var(--lime)

.server-card__body
  align-items stretch

.server-card__intro, .server-card__connect
  padding 48px

.server-card__intro
  flex 1.4 1 0

.server-card__connect
  flex .8 1 0

.server-card__intro
  border-right 1px solid var(--line)

.server-card h2, .features h2, .datapacks h2
  margin 0
  color var(--ink)
  font-size clamp(34px, 5vw, 58px)
  font-weight 550
  line-height 1
  letter-spacing -.045em

.server-card__intro > p:last-child, .server-card__connect > p:last-child
  max-width 620px
  margin-top 22px
  color var(--muted)
  line-height 1.7

.server-card__connect code
  display block
  padding 0
  color var(--ink)
  background transparent
  font-size clamp(17px, 2vw, 22px)
  overflow-wrap anywhere

.server-card__footer
  display flex
  justify-content space-between
  padding 17px 22px
  border-top 1px solid var(--line)
  color #777c76
  font-size 11px

.lander-collapse
  margin-top 132px

.lander-collapse :deep(.n-collapse-item)
  padding 0
  border-top 1px solid var(--line)

.lander-collapse :deep(.n-collapse-item__header)
  padding 52px 0 44px

.lander-collapse :deep(.n-collapse-item__header-main)
  min-width 0

.lander-collapse :deep(.n-collapse-item__header-extra)
  margin-left 28px

.lander-collapse :deep(.n-collapse-item-arrow)
  margin-left 18px
  color var(--lime)

.lander-collapse :deep(.n-collapse-item__content-wrapper)
  background transparent

.lander-collapse :deep(.n-collapse-item__content-inner)
  padding-top 0

.collapse-tag
  color #10130d
  background var(--lime)
  font-size 9px
  font-weight 800
  letter-spacing .12em

.section-heading
  width 100%

.section-heading > p
  flex 0 1 470px
  max-width 470px
  color var(--muted)
  line-height 1.7

.feature-grid
  align-items stretch

.feature-panel
  flex 1 1 0
  position relative
  min-height 600px
  padding 42px
  border 1px solid var(--line)
  background #111411

.feature-panel--warm
  background #17120f

.feature-panel__number
  position absolute
  top 42px
  right 42px
  color #555a53
  font-family ui-monospace, monospace
  font-size 12px

.feature-panel h3, .datapack h3
  margin 0
  color var(--ink)
  font-size 25px
  font-weight 550

.feature-panel__lead
  max-width 390px
  margin 14px 0 34px
  color var(--muted)
  line-height 1.6

.check-list
  margin 0
  padding 0
  list-style none

.check-list li
  position relative
  padding 11px 0 11px 25px
  border-top 1px solid var(--line)
  color #c6c8c3
  font-size 14px

.check-list li::before
  content '×'
  position absolute
  left 2px
  color var(--lime)

.datapack-grid
  border-top 1px solid var(--line)
  border-left 1px solid var(--line)

.datapack
  flex 0 0 33.3333%
  box-sizing border-box
  min-height 210px
  padding 30px
  border-right 1px solid var(--line)
  border-bottom 1px solid var(--line)

.datapack__top
  display flex
  justify-content space-between
  gap 16px

.datapack__top span
  color var(--lime)

.datapack__author
  margin 8px 0 24px
  color var(--lime)
  font-size 10px
  letter-spacing .1em
  text-transform uppercase

.datapack > p:last-child
  color var(--muted)
  font-size 13px
  line-height 1.65

.footer
  display flex
  justify-content space-between
  align-items center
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
    padding 78px 0 72px

  .server-card__body, .section-heading, .feature-grid
    flex-direction column !important

  .server-card__intro
    border-right 0
    border-bottom 1px solid var(--line)

  .server-card__intro, .server-card__connect, .feature-panel
    padding 30px

  .server-card__footer
    align-items flex-start
    flex-direction column
    gap 6px

  .lander-collapse
    margin-top 88px

  .lander-collapse :deep(.n-collapse-item__header)
    padding 40px 0 32px

  .section-heading
    gap 22px

  .section-heading > p
    justify-self start

  .feature-panel
    min-height auto

  .feature-panel__number
    top 34px
    right 30px

  .datapack-grid
    align-items stretch

  .datapack
    flex-basis 50%

@media (max-width: 520px)
  .nav__cta
    padding 9px 11px

  .hero__title
    font-size 54px

  .hero__meta
    align-items flex-start

  .datapack-grid
    flex-direction column

  .datapack
    flex-basis auto

  .collapse-tag
    display none

  .footer
    align-items flex-start
    flex-direction column
    gap 14px

@media (prefers-reduced-motion: reduce)
  .button
    transition none
</style>
