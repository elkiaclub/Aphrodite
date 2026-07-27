<template lang="pug">
    .logo
      img(src="../assets/icon.svg")
      svg(viewbox='0 0 100% 100%')
        symbol#s-text
          text(text-anchor='middle' x='50%' y='90%') elkia.club
        g.g-ants(filter="url(#Neon)") // NEON GLOW
          use.text-copy(xlink:href='#s-text')
</template>


<style scoped lang="stylus">
      @import '../styles/media'
      .logo
        overflow hidden // fixes scrollbar appearing when resizing the window too fast (while the transform is still animating width)
        width auto
        font-weight: 800;
        display flex
        font-size 24px
        flex-direction row
        justify-content center
        align-items center
        max-height 250px
        will-change transform
        border-radius 33px
        background rgba(27, 27, 30, 0.88)
        border 1px solid #4d5259
        +maxXs()
          border-radius .8em
          border-bottom 1px solid #4d5259
      svg
        transition all .2s ease-in-out
        display: block
        justify-content center
        font: 5em 'Segoe UI'
        height 120px
        min-width 500px
        margin-right 15px
        +maxMd()
          font-size: 4em
          min-width 400px
          height 100px
          margin-right 10px
        +maxXs()
          height 66px
          font-size: 2.8em
          min-width 300px
          margin-right 0
          margin-left -8px
      img
        transition all .2s ease-in-out
        height 120px
        +maxMd()
          height 100px
        +maxXs()
          height 66px
      .text-copy
        fill #1a4
        user-select: none
        +maxMd()
          stroke-width 1.5px
        +maxXs()
          stroke-width 1px
        stroke-dashoffset 0
        animation: stroke-offset 7.5s infinite linear
    </style>
