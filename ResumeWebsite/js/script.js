$(function () {
  // mobile menu
  $('#menu').on('click', function () { $('#links').toggleClass('open'); });

  // typing effect on the home page
  var roles = ['B.E. CSE Student', 'Python & Django Developer', 'AI Enthusiast'], r = 0, c = 0, del = false;
  function type() {
    var word = roles[r];
    c += del ? -1 : 1;
    $('#typed').text(word.slice(0, c));
    var wait = del ? 50 : 100;
    if (c === word.length) { del = true; wait = 1500; }
    else if (c === 0) { del = false; r = (r + 1) % roles.length; }
    setTimeout(type, wait);
  }
  if ($('#typed').length) type();

  // fade in sections and fill skill bars on scroll
  function reveal() {
    $('.reveal').each(function () {
      if (this.getBoundingClientRect().top < window.innerHeight - 40) {
        $(this).addClass('show').find('.bar i').each(function () { $(this).css('width', $(this).data('w') + '%'); });
      }
    });
  }
  $(window).on('scroll resize', reveal);
  reveal();

  // project filter
  $('.filters button').on('click', function () {
    var f = $(this).data('f');
    $(this).addClass('on').siblings().removeClass('on');
    $('.project').each(function () {
      $(this).toggle(f === 'all' || $(this).data('cat').split(' ').indexOf(f) > -1);
    });
  });

  // contact form validation
  $('#contact').on('submit', function (e) {
    e.preventDefault();
    var form = this, valid = true;
    var rules = {
      name: [/^.{3,}$/, 'Enter at least 3 characters'],
      email: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email'],
      phone: [/^([6-9]\d{9})?$/, 'Enter a valid 10-digit number'],
      message: [/^[\s\S]{10,}$/, 'Enter at least 10 characters']
    };
    $(form).find('.err').remove();
    $.each(rules, function (field, rule) {
      var el = $(form.elements[field]), ok = rule[0].test($.trim(el.val()));
      el.toggleClass('bad', !ok);
      if (!ok) { el.after('<span class="err">' + rule[1] + '</span>'); valid = false; }
    });
    $('#ok').prop('hidden', !valid);
    if (valid) form.reset();
  });
});
