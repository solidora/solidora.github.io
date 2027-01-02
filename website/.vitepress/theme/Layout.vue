<script setup lang="ts">
import { useData } from "vitepress";
import DefaultTheme, { VPButton } from "vitepress/theme";

const { frontmatter } = useData();
</script>

<template>
  <DefaultTheme.Layout>
    <!-- Home page only: `languages` comes from `hero` in index.md. -->
    <template #home-hero-info-after>
      <div class="hero-languages">
        <span>Available for:</span>
        <VPButton
          v-for="language in frontmatter.hero.languages"
          :key="language.link"
          theme="alt"
          :text="language.text"
          :href="language.link"
        />
      </div>
    </template>
  </DefaultTheme.Layout>
</template>

<style scoped>
.hero-languages {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding-top: 20px;
  font-weight: 500;
}

@media (min-width: 960px) {
  .hero-languages {
    justify-content: flex-start;
  }
}
</style>
