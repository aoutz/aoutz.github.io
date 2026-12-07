import { getCollection, type CollectionEntry } from 'astro:content';
import { categories } from '../data/skills';
import { withActivityMedia, withExperienceMedia, withProjectMedia } from './dropins';

export type Experience = CollectionEntry<'experiences'>;
export type Project = CollectionEntry<'projects'>;
export type Activity = CollectionEntry<'activities'>;
export type Competency = CollectionEntry<'competencies'>;

const categoryRank = Object.fromEntries(categories.map((c, i) => [c.id, i]));

export async function getExperiences(): Promise<Experience[]> {
  const all = await getCollection('experiences', (e) => !e.data.draft);
  return all.map(withExperienceMedia).sort((a, b) => a.data.order - b.data.order);
}

export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects', (p) => !p.data.draft);
  return all.map(withProjectMedia).sort(
    (a, b) => categoryRank[a.data.category] - categoryRank[b.data.category] || a.data.order - b.data.order,
  );
}

export async function getActivities(): Promise<Activity[]> {
  const all = await getCollection('activities', (a) => !a.data.draft);
  return all.map(withActivityMedia).sort((a, b) => a.data.order - b.data.order);
}

export async function getCompetencies(): Promise<Competency[]> {
  return getCollection('competencies');
}

export const experienceHref = (id: string) => `/experience/${id}/`;
export const projectHref = (id: string) => `/projects/${id}/`;
export const activityHref = (id: string) => `/about/#${id}`;

/** Everything on the site that cites a competency. */
export async function evidenceFor(competencyId: string) {
  const [experiences, projects, activities] = await Promise.all([getExperiences(), getProjects(), getActivities()]);
  const has = (skills: { id: string }[]) => skills.some((s) => s.id === competencyId);
  return {
    experiences: experiences.filter((e) => has(e.data.skills)),
    projects: projects.filter((p) => has(p.data.skills)),
    activities: activities.filter((a) => has(a.data.skills)),
  };
}

/** Experiences that list a project among their related projects. */
export async function experiencesForProject(projectId: string) {
  const experiences = await getExperiences();
  return experiences.filter((e) => e.data.relatedProjects.some((p) => p.id === projectId));
}

/** Projects related to a project in either direction. */
export async function relatedProjectsFor(project: Project) {
  const projects = await getProjects();
  const ids = new Set(project.data.relatedProjects.map((p) => p.id));
  for (const p of projects) if (p.data.relatedProjects.some((r) => r.id === project.id)) ids.add(p.id);
  ids.delete(project.id);
  return projects.filter((p) => ids.has(p.id));
}

export type Story = {
  kind: 'experience' | 'project';
  id: string;
  href: string;
  entry: Experience | Project;
};

/** Experiences and projects marked `featured: true`, in `featuredOrder`. */
export async function getFeaturedStories(): Promise<Story[]> {
  const [experiences, projects] = await Promise.all([getExperiences(), getProjects()]);
  const stories: (Story & { rank: number })[] = [
    ...experiences
      .filter((e) => e.data.featured)
      .map((e) => ({ kind: 'experience' as const, id: e.id, href: experienceHref(e.id), entry: e, rank: e.data.featuredOrder })),
    ...projects
      .filter((p) => p.data.featured)
      .map((p) => ({ kind: 'project' as const, id: p.id, href: projectHref(p.id), entry: p, rank: p.data.featuredOrder })),
  ];
  return stories.sort((a, b) => a.rank - b.rank);
}
