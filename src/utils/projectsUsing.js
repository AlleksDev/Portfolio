import projects from '../data/projects'

export const projectsUsing = pattern => projects.filter(({ designPatterns, technologies }) =>
  [...designPatterns, ...technologies].some(item => pattern.test(item)))
