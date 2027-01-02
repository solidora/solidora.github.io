<script setup lang="ts">
import { useData } from "vitepress";
import DefaultTheme, { VPButton } from "vitepress/theme";

const { frontmatter } = useData();
</script>

<template>
  <DefaultTheme.Layout>
    <!-- Home page only: `description` and `languages` come from `hero` in index.md. -->
    <template #home-hero-info-after>
      <p class="hero-description">{{ frontmatter.hero.description }}</p>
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
.hero-description {
  margin: 0 auto;
  padding-top: 16px;
  max-width: 576px;
  line-height: 28px;
  text-wrap: pretty;
}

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
  .hero-description {
    margin: 0;
  }

  .hero-languages {
    justify-content: flex-start;
  }
}
</style>
