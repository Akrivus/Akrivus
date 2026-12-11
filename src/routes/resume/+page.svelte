<script>
  import { base } from '$app/paths';
  import { summary, experience, projects, skills, evidence } from '$lib/portfolio/resume.js';
</script>

<svelte:head>
  <title>Résumé | Owen Adrian</title>
  <meta name="description" content={summary} />
</svelte:head>

<article class="resume">
  <header>
    <h1>Owen Adrian</h1>
    <p class="lede">{summary}</p>
    <ul class="contact" aria-label="Contact and profiles">
      <li><a href="https://owen.codes/">owen.codes</a></li>
      <li><a href="mailto:akrivus@gmail.com">akrivus@gmail.com</a></li>
      <li><a href="https://github.com/Akrivus">GitHub</a></li>
      <li><a href="https://linkedin.com/in/owen-adrian">LinkedIn</a></li>
    </ul>
    <a class="download" href="{base}/Owen-Adrian-Software-Developer-Resume.pdf" download>Download résumé (PDF)</a>
  </header>

  <section aria-labelledby="experience">
    <h2 id="experience">Experience</h2>
    {#each experience as job}
      <div class="position">
        <h3>{job.role} · {job.organization}</h3>
        <p class="dates">{job.dates}</p>
        <ul>
          {#each job.claims as [claim, id]}
            <li>{claim} <a class="source" href="{base}/work/{evidence.get(id).slug}/">Read about {evidence.get(id).title}</a></li>
          {/each}
        </ul>
      </div>
    {/each}
  </section>

  <section aria-labelledby="projects">
    <h2 id="projects">Selected projects</h2>
    <ul>
      {#each projects as { title, claim: [description, id] }}
        <li>
          <strong class="print-title">{title}.</strong>
          <a class="source" href="{base}/work/{evidence.get(id).slug}/">{title}</a>
          {description}
        </li>
      {/each}
    </ul>
  </section>

  <section aria-labelledby="skills">
    <h2 id="skills">Skills</h2>
    <dl>
      {#each skills as [label, value]}
        <dt>{label}</dt>
        <dd>{value}</dd>
      {/each}
    </dl>
  </section>
</article>

<style>
  .resume { max-width: 52rem; }
  .contact { display: flex; flex-wrap: wrap; gap: 0.25rem 1rem; list-style: none; padding: 0; }
  .position { margin-bottom: 1.25rem; }
  h3 { margin-bottom: 0.2rem; font-size: 1.1rem; }
  .dates { color: #495245; margin: 0; }
  .source { font-size: 0.9em; }
  .print-title { display: none; }
  dt { font-weight: 650; }
  dd { margin: 0 0 0.4rem; }

  @page { size: letter; margin: 0.55in; }

  @media print {
    .resume { max-width: none; font-size: 10.5pt; line-height: 1.35; }
    h1 { font-size: 27pt; margin: 0 0 6pt; }
    h2 { font-size: 15pt; margin: 10pt 0 4pt; border-bottom: 1px solid #bbb; }
    h3 { font-size: 11pt; margin: 0 0 2pt; }
    h2, h3 { break-after: avoid; }
    .lede { font-size: inherit; max-width: none; margin: 0 0 4pt; color: inherit; }
    .position { margin-bottom: 7pt; break-inside: avoid; }
    ul, dl { margin: 3pt 0; }
    ul { padding-left: 17pt; }
    .contact { padding: 0; }
    .dates { color: inherit; }
    .download, .source { display: none; }
    .print-title { display: inline; }
  }
</style>
