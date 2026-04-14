/**
 * main.js
 * Custom JavaScript for the Bootstrap starter.
 *
 * Rules:
 * - Vanilla JS only. No libraries, no frameworks.
 * - Bootstrap handles modals, dropdowns, accordions — use it before writing custom JS.
 * - If this file grows beyond ~100 lines, question whether the feature belongs here.
 * - JS enhances the page. The page must be fully readable without it.
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================
  // Active nav link
  // Marks the current page's nav link as active based on URL.
  // =========================================================
  const navLinks = document.querySelectorAll('.nav-link');
  const current  = window.location.pathname.split('/').pop() || 'index.html';

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === current) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });

  // =========================================================
  // Smooth scroll for in-page anchor links
  // =========================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // =========================================================
  // Add your custom JS below this line.
  // Keep functions small and focused.
  // =========================================================

});
