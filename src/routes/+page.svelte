<script>
  import { base } from '$app/paths';
  import { featuredWork, writing } from '$lib/portfolio/work.js';
</script>

<svelte:head>
  <title>Owen Adrian | Software Engineer and Team Lead</title>
  <meta name="description" content="Owen Adrian builds software for public programs and designs systems for multiplayer games and AI-driven media." />
</svelte:head>

<section class="intro" aria-labelledby="intro">
  <div>
    <h1 id="intro">Owen Adrian</h1>
    <p class="lede">I’m a software engineer and team lead. I build software for public programs and design systems for multiplayer games and AI-driven media.</p>
    <a class="button" href="{base}/resume/">Read my résumé</a>
  </div>
  <img src="{base}/obsidian/Images/Portrait2.jpg" alt="Owen Adrian" />
</section>

<section class="selected" aria-labelledby="selected">
  <h2 id="selected">Selected work</h2>
  <div class="work-grid">
    {#each featuredWork as entry}
      <article>
        <p class="category">{entry.category}</p>
        <h3><a href="{base}/work/{entry.slug}/">{entry.title}</a></h3>
        <p>{entry.summary}</p>
      </article>
    {/each}
  </div>
  <a href="{base}/work/">Browse all work</a>
</section>

<section class="notes" aria-labelledby="writing">
  <h2 id="writing">Writing</h2>
  {#each writing as entry}
    <article>
      <h3><a href="{base}/writing/{entry.slug}/">{entry.title}</a></h3>
      <p>{entry.summary}</p>
    </article>
  {/each}
</section>

<style>
  .intro {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    column-gap: clamp(1rem, 5vw, 4rem);
  }
  .intro img {
    display: block;
    width: clamp(8rem, 19vw, 14rem);
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: 50%;
  }
  .button {
    display: inline-block;
    background: #315c49;
    color: #fff;
    padding: 0.55rem 1rem;
    border-radius: 0.25rem;
  }
  .button:hover { background: #244534; }
  .selected, .notes { margin-top: clamp(2.5rem, 7vw, 5rem); }
  .work-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
    margin-bottom: 1rem;
  }
  .work-grid article {
    border-top: 2px solid #315c49;
    background: #eeefe7;
    padding: 1rem;
  }
  h3 { font-size: 1.2rem; margin: 0.35rem 0; }
  article p { margin: 0.35rem 0; }
  @media (max-width: 42rem) {
    .intro { grid-template-columns: 1fr; gap: 1.5rem; }
    .intro img { grid-row: 1; }
    .work-grid { grid-template-columns: 1fr; }
  }
</style>
