<script setup lang="ts">
import { seasons } from "../assets/seasons"

</script>

<template lang="pug">
  .container
    .row
      .col
        p The server map is reset. When that happens we call the seasons end, resulting in a world download becoming published. Here is the previous:
        .section(v-for="season in seasons" :key="season" )
          .header {{season.worldDownloadUrl}}
          .main  {{season.date}}
</template>

<style scoped lang="stylus">

</style>
