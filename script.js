$(document).ready(function() {
  const themeToggle = $('.theme-toggle');
  const body = $('body');
  const icon = themeToggle.find('i');

  if (localStorage.getItem('theme') === 'dark') {
    body.attr('data-theme', 'dark');
    icon.removeClass('fa-moon').addClass('fa-sun');
  }

  themeToggle.on('click', function() {
    if (body.attr('data-theme') === 'dark') {
      body.removeAttr('data-theme');
      icon.removeClass('fa-sun').addClass('fa-moon');
      localStorage.setItem('theme', 'light');
    } else {
      body.attr('data-theme', 'dark');
      icon.removeClass('fa-moon').addClass('fa-sun');
      localStorage.setItem('theme', 'dark');
    }
  });

  $('.contact-form').on('submit', function(e) {
    e.preventDefault();
    alert('Thank you! I will get back to you soon.');
    this.reset();
  });

  $('a[href^="#"]').on('click', function(e) {
    if (this.hash !== "") {
      e.preventDefault();
      $('html, body').animate({scrollTop: $(this.hash).offset().top - 80}, 800);
    }
  });
});