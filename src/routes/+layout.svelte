<script>
  import { base } from '$app/paths';
</script>

<a class="skip-link" href="#content">Skip to content</a>
<header class="site-header shell">
  <a class="wordmark" href="{base}/">owen.codes</a>
  <nav aria-label="Main navigation">
    <a href="{base}/work/">Work</a>
    <a href="{base}/writing/">Writing</a>
    <a href="{base}/resume/">Résumé</a>
  </nav>
</header>

<main id="content" class="shell" tabindex="-1">
  <slot />
</main>

<footer class="site-footer shell">
  <span>Owen Adrian</span>
  <div>
    <a href="https://github.com/Akrivus">GitHub</a>
    <a href="https://linkedin.com/in/owen-adrian">LinkedIn</a>
  </div>
</footer>

<style>
  :global(html) { color-scheme: light; }
  :global(body) {
    margin: 0;
    color: #22261f;
    background: #f8f7f2;
    font: 1rem/1.65 system-ui, sans-serif;
  }
  :global(*) { box-sizing: border-box; }
  :global(a) {
    color: #315c49;
    text-underline-offset: 0.2em;
  }
  :global(a:hover) { color: #192f25; }
  :global(:focus-visible) { outline: 3px solid #315c49; outline-offset: 4px; }
  :global(h1, h2, h3) { line-height: 1.15; }
  :global(h1) {
    font: 500 clamp(2.55rem, 7vw, 5.1rem)/1.04 Georgia, serif;
    letter-spacing: -0.045em;
    margin: 0 0 1.25rem;
  }
  :global(h2) {
    font: 500 clamp(1.65rem, 4vw, 2.4rem)/1.15 Georgia, serif;
    letter-spacing: -0.025em;
  }
  :global(.lede) { font-size: 1.2rem; max-width: 41rem; color: #495245; }
  :global(.prose) { max-width: 44rem; overflow-wrap: anywhere; }
  :global(.prose img) { max-width: 100%; height: auto; }
  :global(.prose h2) { margin-top: 2rem; }
  :global(.category) {
    color: #495b4d;
    font-size: 0.82rem;
    font-weight: 650;
  }
  .shell { width: min(100% - 2.5rem, 70rem); margin-inline: auto; }
  .site-header, .site-footer {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    flex-wrap: wrap;
    column-gap: 1.5rem;
    row-gap: 0.5rem;
    padding-block: 1.15rem;
  }
  .site-header { border-bottom: 1px solid #d8dbd0; }
  .site-footer {
    border-top: 1px solid #d8dbd0;
    margin-top: 4.5rem;
    color: #495245;
  }
  nav, .site-footer div { display: flex; flex-wrap: wrap; gap: 1rem; }
  .wordmark { font-weight: 750; color: inherit; }
  main { padding-top: clamp(2.25rem, 6vw, 5rem); }
  .skip-link { position: absolute; left: 1rem; top: -5rem; }
  .skip-link:focus { top: 0.5rem; padding: 0.3rem 0.6rem; background: #fff; }
  @media print {
    .site-header, .site-footer, .skip-link { display: none; }
    main.shell { width: auto; padding: 0; }
    :global(body) { background: white; color: black; }
  }
</style>
