<script>
  import { base } from '$app/paths';
  import { archivedWork, featuredWork } from '$lib/portfolio/work.js';
</script>

<svelte:head>
  <title>Work | Owen Adrian</title>
  <meta name="description" content="Selected engineering case studies and archived projects by Owen Adrian." />
</svelte:head>

<h1>Work</h1>
<h2>Selected work</h2>
<ul>
  {#each featuredWork as entry}
    <li>
      <a href="{base}/work/{entry.slug}/">{entry.title}</a>
      <p>{entry.summary}</p>
    </li>
  {/each}
</ul>

<h2>Project archive</h2>
<ul>
  {#each archivedWork as entry}
    <li><a href="{base}/work/{entry.slug}/">{entry.title}</a></li>
  {/each}
</ul>

<details>
  <summary>Skills inventory</summary>
  <a href="{base}/obsidian/My%20Skills.md">Read the skills inventory</a>
</details>

<style>
  p { margin-top: 0.2rem; }
</style>
