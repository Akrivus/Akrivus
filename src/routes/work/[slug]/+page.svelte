<script>
  import { base } from '$app/paths';
  import Content from '$lib/components/Content.svelte';

  export let data;
  $: entry = data.entry;
</script>

<svelte:head>
  <title>{entry.title} | Owen Adrian</title>
  <meta name="description" content={entry.summary} />
</svelte:head>

<p><a href="{base}/work/">All work</a></p>
<article class="prose">
  <p class="category">{entry.category}</p>
  <h1>{entry.title}</h1>
  {#if entry.category !== 'Archive'}
    <p class="lede">{entry.summary}</p>
  {/if}
  <Content source={entry.source} />
  {#if entry.repository}
    <p><a href={entry.repository}>View the repository</a></p>
  {/if}
</article>
