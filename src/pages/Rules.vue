<script setup lang="ts">
import { NFlex, NTag } from 'naive-ui'

const rules = [
  {
    number: '01',
    title: 'The Golden Rule',
    text: 'Elkia is built on respect, acceptance, and a love of gaming. Value every member, old or new, as an equal and treat others as you would like to be treated.',
  },
  {
    number: '02',
    title: 'No griefing or stealing',
    text: "Do not damage or take anyone else's property. If you need resources, ask for support and respect the grind.",
  },
  {
    number: '03',
    title: 'Be mature',
    text: "We are all adults here. Hate speech and slurs are not tolerated. Do not spam, and bullying is absolutely not okay.",
  },
  {
    number: '04',
    title: 'Keep it civil',
    text: 'Discussion and the occasional debate are welcome. Always remember the golden rule and keep conversations friendly.',
  },
  {
    number: '05',
    title: 'Label personal property',
    text: 'Use signs or banners to label your belongings. Anything unclaimed is fair game.',
  },
  {
    number: '06',
    title: 'No non-consensual PvP',
    text: 'Ask before starting a fight. Items go back to the fallen unless both sides agree otherwise beforehand.',
  },
  {
    number: '07',
    title: 'Item duplication',
    text: 'Only approved duplication is allowed: gravity blocks and TNT entities, using approved machines.',
  },
  {
    number: '08',
    title: 'No hacking',
    text: 'Hacked clients are strictly forbidden. Performance and quality-of-life mods are okay. Check with Server Support when unsure.',
  },
  {
    number: '09',
    title: 'Pranking',
    text: 'Keep pranks fun and easy to clean up. Never use anything destructive, including TNT, lava, or other hazards.',
  },
  {
    number: '10',
    title: 'Application codeword',
    text: 'Include "penguin" in your application to show that you are cool.',
  },
  {
    number: '11',
    title: 'Be a bro, please regrow',
    text: 'Leave no trace. Fill creeper holes, complete tree chopping, replant saplings, and do not litter.',
  },
]
</script>

<template lang="pug">
.rules-page
  .glow.glow--top(aria-hidden="true")
  .glow.glow--bottom(aria-hidden="true")

  nav.nav(aria-label="Main navigation")
    RouterLink.brand(to="/" aria-label="Elkia home")
      img.brand__mark(src="../assets/logo_without_text.svg" alt="")
      span ELKIA
    RouterLink.nav__link(to="/seasons") Previous seasons
    NTag.nav__tag(size="small" :bordered="false" round) COMMUNITY GUIDELINES

  main.content
    header.hero
      p.eyebrow THE WAY WE PLAY
      h1.hero__title Community #[span guidelines.]
      NFlex.hero__details(:size="32" align="flex-end" justify="space-between" :wrap="false")
        p.hero__copy
          | Elkia works because of respect, trust, and a community that looks after one another.
        p.hero__aside
          | These guidelines apply everywhere, in the server and across our community spaces.

    .rules-rule
      span 11 GUIDELINES
      span ONE COMMUNITY

    section.rules-grid(aria-label="Community guidelines")
      article.rule-card(v-for="rule in rules" :key="rule.number")
        NFlex.rule-card__header(justify="space-between" align="flex-start")
          span.rule-card__number {{ rule.number }}
          span.rule-card__mark(aria-hidden="true") +
        h2.rule-card__title {{ rule.title }}
        p.rule-card__text {{ rule.text }}

  NFlex.footer(justify="space-between" align="center")
    RouterLink.brand(to="/")
      img.brand__mark(src="../assets/logo_without_text.svg" alt="")
      span ELKIA
    p Built on respect. Played together.
</template>

<style scoped lang="stylus">
.rules-page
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
  justify-self center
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
  max-width 980px
  padding 104px 0 86px

.eyebrow
  margin 0 0 18px
  color var(--lime)
  font-size 11px
  font-weight 750
  letter-spacing .2em

.hero__title
  max-width 900px
  margin 0
  color var(--ink)
  font-size clamp(58px, 9vw, 118px)
  font-weight 600
  line-height .88
  letter-spacing -.075em

.hero__title span
  color var(--lime)

.hero__details
  margin-top 42px

.hero__copy
  max-width 620px
  color #c3c4bf
  font-size clamp(18px, 2vw, 23px)
  line-height 1.55

.hero__aside
  flex 0 1 340px
  max-width 340px
  color var(--muted)
  font-size 13px
  line-height 1.65

.rules-rule
  display flex
  justify-content space-between
  padding 17px 0
  border-top 1px solid var(--line)
  border-bottom 1px solid var(--line)
  color #747972
  font-family ui-monospace, monospace
  font-size 10px
  letter-spacing .14em

.rules-grid
  display grid
  grid-template-columns repeat(3, 1fr)
  border-left 1px solid var(--line)
  margin-top 48px

.rule-card
  min-height 260px
  padding 28px 30px 32px
  border-right 1px solid var(--line)
  border-bottom 1px solid var(--line)
  background rgba(255, 255, 255, .018)
  transition background .2s ease, transform .2s ease

.rule-card:first-child
  grid-column span 2
  min-height 290px
  background rgba(200, 255, 90, .055)

.rule-card:hover
  background rgba(200, 255, 90, .055)
  transform translateY(-3px)

.rule-card__header
  margin-bottom 48px

.rule-card__number
  color var(--lime)
  font-family ui-monospace, monospace
  font-size 11px
  letter-spacing .12em

.rule-card__mark
  color #747972
  font-family ui-monospace, monospace
  font-size 18px

.rule-card__title
  max-width 360px
  margin 0 0 14px
  color var(--ink)
  font-size clamp(22px, 2.5vw, 32px)
  font-weight 550
  line-height 1.05
  letter-spacing -.035em

.rule-card__text
  max-width 560px
  color var(--muted)
  font-size 15px
  line-height 1.65

.footer
  min-height 120px
  color var(--muted)
  border-top 1px solid var(--line)
  margin-top 96px
  font-size 13px

@media (max-width: 900px)
  .nav
    grid-template-columns 1fr auto

  .nav__link
    display none

  .hero
    padding 78px 0 68px

  .hero__details
    align-items flex-start
    flex-direction column

  .hero__aside
    flex-basis auto
    max-width 620px
    margin-top 0

  .rules-grid
    grid-template-columns repeat(2, 1fr)

  .rule-card:first-child
    grid-column span 2

@media (max-width: 620px)
  .nav, .content, .footer
    width calc(100% - 32px)

  .nav
    min-height 72px

  .nav__tag
    max-width 130px
    text-align center

  .hero
    padding 64px 0 54px

  .hero__title
    font-size 52px

  .rules-grid
    grid-template-columns 1fr

  .rule-card,
  .rule-card:first-child
    grid-column span 1
    min-height 220px

  .rule-card__header
    margin-bottom 38px

  .footer
    min-height 100px
    align-items flex-start
    flex-direction column
    justify-content center
    gap 14px
    margin-top 64px
</style>