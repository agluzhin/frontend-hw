/**
 * YouTalk — Main Application Script
 *
 * Responsibilities:
 *  1. Mobile navigation (burger menu toggle + scroll lock)
 *  2. Blog article category filters
 */

document.addEventListener('DOMContentLoaded', () => {

  /* -------------------------------------------------------------------------
     1. Mobile Navigation
     - Toggles the .header__nav--active class to slide the menu in/out
     - Keeps aria-expanded in sync for accessibility
     - Locks page scroll when the menu is open
  -------------------------------------------------------------------------- */

  const burgerBtn = document.querySelector('.header__burger');
  const headerNav = document.querySelector('.header__nav');

  if (burgerBtn && headerNav) {
    burgerBtn.addEventListener('click', () => {
      const isExpanded = burgerBtn.getAttribute('aria-expanded') === 'true';

      burgerBtn.setAttribute('aria-expanded', String(!isExpanded));
      burgerBtn.classList.toggle('header__burger--active');
      headerNav.classList.toggle('header__nav--active');
      document.body.classList.toggle('page--lock');
    });
  }

  /* -------------------------------------------------------------------------
     2. Article Category Filters
     - Reads data-filter on each button
     - Shows / hides .card elements by matching their data-category attribute
  -------------------------------------------------------------------------- */

  const filterButtons = document.querySelectorAll('.filters__btn');
  const cards         = document.querySelectorAll('.card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Update active state
      filterButtons.forEach(btn => btn.classList.remove('filters__btn--active'));
      button.classList.add('filters__btn--active');

      const filterValue = button.getAttribute('data-filter');

      cards.forEach(card => {
        const categories = (card.getAttribute('data-category') || '').split(' ');
        const isVisible  = filterValue === 'all' || categories.includes(filterValue);

        card.style.display = isVisible ? 'flex' : 'none';
      });
    });
  });

});
