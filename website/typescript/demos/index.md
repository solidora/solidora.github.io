# TypeScript demos

Small apps built on the Solidora providers: real in production, deterministic in tests.  
They run in your browser, and keep what you do there.

<script setup>
import { data as demos } from "../../.vitepress/demos.data";
</script>

<!-- `target` makes the browser load the demo itself: the site's router only knows its own pages. -->
<table>
  <thead>
    <tr><th>Demo</th><th>What it is</th><th>Code</th></tr>
  </thead>
  <tbody>
    <tr v-for="demo in demos" :key="demo.link">
      <td><a :href="demo.link" target="_self">{{ demo.title }}</a></td>
      <td v-html="demo.description"></td>
      <td><a :href="demo.source">Source</a></td>
    </tr>
  </tbody>
</table>
