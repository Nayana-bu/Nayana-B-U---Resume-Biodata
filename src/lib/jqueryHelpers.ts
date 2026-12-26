import $ from 'jquery';

/**
 * Smoothly animate skill progress bars inside a container using jQuery.
 * Respects prefers-reduced-motion.
 */
export function animateSkillBars(containerEl: HTMLElement | null): void {
  if (!containerEl) return;
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const $bars = $(containerEl).find('[data-skill-level]');
  $bars.each(function () {
    const $bar = $(this);
    const target = Number($bar.attr('data-skill-level')) || 0;
    $bar.stop(true, false);
    if (prefersReduced) {
      $bar.css('width', `${target}%`);
    } else {
      $bar.css('width', '0%').animate({ width: `${target}%` }, 420);
    }
  });
}

/**
 * Smoothly toggle an accordion panel using jQuery slideToggle.
 */
export function togglePanelWithJQuery(panelEl: HTMLElement | null, open: boolean): void {
  if (!panelEl) return;
  const $panel = $(panelEl);
  $panel.stop(true, true);
  if (open) {
    $panel.slideDown(180);
  } else {
    $panel.slideUp(160);
  }
}

/**
 * Scroll smoothly to top on page route switch using jQuery.
 */
export function scrollPageToTop(): void {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    window.scrollTo(0, 0);
  } else {
    $('html, body').stop(true).animate({ scrollTop: 0 }, 180);
  }
}

/**
 * Flash a subtle feedback message via jQuery fadeIn/fadeOut.
 */
export function flashFeedback(el: HTMLElement | null): void {
  if (!el) return;
  const $el = $(el);
  $el.stop(true, true).fadeIn(140).delay(1800).fadeOut(220);
}

/**
 * Validate contact form inputs using clean JS rules.
 */
export interface ValidationErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function validateContactForm(fields: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!fields.name.trim() || fields.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!fields.email.trim() || !emailRegex.test(fields.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!fields.subject.trim() || fields.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject line.';
  }
  if (!fields.message.trim() || fields.message.trim().length < 10) {
    errors.message = 'Please write at least 10 characters in your message.';
  }
  return errors;
}
