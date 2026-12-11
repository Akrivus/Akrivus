<script>
  import SvelteMarkdown from 'svelte-markdown';
  import { onMount } from 'svelte';

  export let src = undefined;
  export let source = undefined;

  onMount(async () => {
    if (!src) return;
    const response = await fetch(src);
    source = response.ok ? await response.text() : 'This content could not be loaded.';
  });
</script>

{#if source}
  <SvelteMarkdown {source} />
{/if}
