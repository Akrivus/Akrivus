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

<p><a href="{base}/writing/">All writing</a></p>
<article class="prose">
  <h1>{entry.title}</h1>
  <Content source={entry.source} />
  <p><a href="{base}/work/{entry.related.slug}/">Read the {entry.related.title} case study</a></p>
</article>
