<script>
  import { base } from '$app/paths';
  import { writing } from '$lib/portfolio/work.js';
</script>

<svelte:head>
  <title>Writing | Owen Adrian</title>
  <meta name="description" content="Owen Adrian’s notes on engineering and building software." />
</svelte:head>

<h1>Writing</h1>
{#each writing as entry}
  <article>
    <h2><a href="{base}/writing/{entry.slug}/">{entry.title}</a></h2>
    <p>{entry.summary}</p>
  </article>
{/each}
