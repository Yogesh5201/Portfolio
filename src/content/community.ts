import type { Testimonial, Talk, Hackathon, OpenSourceContribution, ResearchPaper } from "./types";

/**
 * ============================================================================
 *  FUTURE-READY SECTIONS
 * ============================================================================
 *  Each of these is fully typed and wired into the site. Their sections
 *  auto-hide while the arrays are empty, so there is no empty state to manage.
 *  Populate any array below and the corresponding section appears automatically.
 * ============================================================================
 */

/** TODO: add recommendations from mentors, leads or teammates. */
export const testimonials: Testimonial[] = [];

/** TODO: add conference / meetup talks. */
export const talks: Talk[] = [];

/** TODO: add hackathon participations and results. */
export const hackathons: Hackathon[] = [];

/** TODO: add open-source contributions (PRs merged, libraries maintained). */
export const openSource: OpenSourceContribution[] = [];

/** TODO: add published papers or preprints. */
export const research: ResearchPaper[] = [];
