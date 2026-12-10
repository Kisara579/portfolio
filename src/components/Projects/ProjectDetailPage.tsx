import { useEffect } from "react";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { projects } from "../../data/projects";
import Navbar from "../Navbar/Navbar";

type ProjectDetailPageProps = {
  slug: string;
};

function ProjectDetailPage({ slug }: ProjectDetailPageProps) {
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    if (!project) return;
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    const canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    const openGraphTitle = document.querySelector<HTMLMetaElement>(
      'meta[property="og:title"]',
    );
    const openGraphDescription = document.querySelector<HTMLMetaElement>(
      'meta[property="og:description"]',
    );
    const openGraphUrl = document.querySelector<HTMLMetaElement>(
      'meta[property="og:url"]',
    );
    const twitterTitle = document.querySelector<HTMLMetaElement>(
      'meta[name="twitter:title"]',
    );
    const twitterDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="twitter:description"]',
    );
    const previousDescription = description?.content;
    const previousCanonical = canonical?.href;
    const previousOpenGraphTitle = openGraphTitle?.content;
    const previousOpenGraphDescription = openGraphDescription?.content;
    const previousOpenGraphUrl = openGraphUrl?.content;
    const previousTwitterTitle = twitterTitle?.content;
    const previousTwitterDescription = twitterDescription?.content;

    document.title = `${project.title} | Kisara Beddawala`;
    if (description) description.content = project.description;
    if (canonical) canonical.href = `https://kisara.work/projects/${project.slug}`;
    if (openGraphTitle) openGraphTitle.content = `${project.title} | Kisara Beddawala`;
    if (openGraphDescription) openGraphDescription.content = project.description;
    if (openGraphUrl) {
      openGraphUrl.content = `https://kisara.work/projects/${project.slug}`;
    }
    if (twitterTitle) twitterTitle.content = `${project.title} | Kisara Beddawala`;
    if (twitterDescription) twitterDescription.content = project.description;

    return () => {
      document.title = previousTitle;
      if (description && previousDescription) {
        description.content = previousDescription;
      }
      if (canonical && previousCanonical) canonical.href = previousCanonical;
      if (openGraphTitle && previousOpenGraphTitle) {
        openGraphTitle.content = previousOpenGraphTitle;
      }
      if (openGraphDescription && previousOpenGraphDescription) {
        openGraphDescription.content = previousOpenGraphDescription;
      }
      if (openGraphUrl && previousOpenGraphUrl) {
        openGraphUrl.content = previousOpenGraphUrl;
      }
      if (twitterTitle && previousTwitterTitle) {
        twitterTitle.content = previousTwitterTitle;
      }
      if (twitterDescription && previousTwitterDescription) {
        twitterDescription.content = previousTwitterDescription;
      }
    };
  }, [project]);

  if (!project) {
    return (
      <div className="min-h-screen bg-minimal-bg text-minimal-text">
        <Navbar />
        <main className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-5 pt-24 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-minimal-accent-ink">
            Project not found
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold sm:text-6xl">
            This case study is unavailable.
          </h1>
          <a
            href="/#projects"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-minimal-accent-ink"
          >
            <FiArrowLeft aria-hidden="true" />
            Return to selected projects
          </a>
        </main>
      </div>
    );
  }

  const contributions =
    project.slug === "birth-cohort-study"
      ? [
          "Low birth weight research",
          "Preterm delivery research",
          "Model development and comparison using XGBoost, Random Forest, Logistic Regression and Linear SVM",
          "Data analysis, evaluation and research dashboard contributions",
          "Research presentations and paper contributions",
        ]
      : project.focusAreas ?? [];
  const relatedProjects = projects.filter(
    (item) => item.slug && item.slug !== project.slug,
  );

  return (
    <div className="min-h-screen bg-minimal-bg text-minimal-text">
      <a
        href="#project-content"
        className="sr-only z-[60] rounded bg-white px-4 py-2 text-minimal-text focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to project
      </a>
      <Navbar />
      <main id="project-content">
        <article className="case-study-page mx-auto max-w-6xl px-5 pb-20 pt-32 sm:px-8 sm:pb-28 sm:pt-40">
          <a
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-minimal-text-secondary transition-colors hover:text-minimal-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-minimal-accent"
          >
            <FiArrowLeft aria-hidden="true" />
            Back to selected projects
          </a>

          <header className="mt-12 grid gap-10 border-b border-minimal-border pb-12 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-minimal-accent-ink">
                {project.index} <span className="px-2 text-minimal-border">/</span>
                {project.category}
              </p>
              <h1 className="case-study-title mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl">
                {project.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-minimal-text-secondary">
                {project.description}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 md:col-span-4 md:justify-end">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-minimal-border px-4 py-2 text-sm font-medium transition-colors hover:border-minimal-accent-soft hover:bg-minimal-accent-light/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-minimal-accent"
              >
                GitHub repository
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </header>

          <div className="my-10 grid min-h-56 items-center gap-8 overflow-hidden border border-minimal-border bg-white px-6 py-8 sm:px-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-minimal-text-muted">
                Project note <span className="px-2 text-minimal-border">/</span>
                {project.index}
              </p>
              <p className="mt-4 font-display text-3xl font-semibold tracking-tight text-minimal-accent-ink sm:text-4xl">
                {project.category}
              </p>
            </div>
            <div className="border-l-2 border-minimal-accent pl-5 md:col-span-7">
              <p className="font-mono text-xs uppercase tracking-wider text-minimal-text-muted">
                Scope
              </p>
              <p className="mt-2 leading-relaxed text-minimal-text-secondary">
                {project.overview}
              </p>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-minimal-text-muted md:col-span-12">
              Editorial overview — not a product screenshot
            </p>
          </div>

          <div className="grid gap-12 md:grid-cols-12 md:gap-16">
            <section className="md:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-minimal-accent-ink">
                Project focus
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight">
                What this work explores
              </h2>
              <ul className="mt-6 divide-y divide-minimal-border border-y border-minimal-border">
                {contributions.map((item) => (
                  <li key={item} className="py-4 text-minimal-text-secondary">
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <aside className="md:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-minimal-accent-ink">
                Technologies
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((technology) => (
                  <span
                    key={technology}
                    className="border border-minimal-border bg-white px-3 py-1.5 text-sm text-minimal-text-secondary"
                  >
                    {technology}
                  </span>
                ))}
              </div>
              <p className="mt-8 border-l-2 border-minimal-border pl-4 text-sm leading-relaxed text-minimal-text-muted">
                {project.verificationNote}
              </p>
            </aside>
          </div>

          <section className="mt-16 border-t border-minimal-border pt-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-minimal-accent-ink">
              Continue exploring
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {relatedProjects.map((related) => (
                <a
                  key={related.slug}
                  href={`/projects/${related.slug}`}
                  className="group flex items-center justify-between border border-minimal-border bg-white p-4 transition-colors hover:border-minimal-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-minimal-accent"
                >
                  <span>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-minimal-text-muted">
                      {related.category}
                    </span>
                    <span className="mt-1 block font-display font-semibold">
                      {related.title}
                    </span>
                  </span>
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="text-minimal-accent-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              ))}
            </div>
          </section>
        </article>
      </main>
      <footer className="border-t border-minimal-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-7 text-xs text-minimal-text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} Kisara Beddawala</p>
          <a href="/#projects" className="hover:text-minimal-accent-ink">
            All selected work
          </a>
        </div>
      </footer>
    </div>
  );
}

export default ProjectDetailPage;
