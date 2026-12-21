$(function () {
  // digits only for mobile, live counter for address
  $('#mobile').on('input', function () { this.value = this.value.replace(/\D/g, ''); });
  $('#address').on('input', function () { $('#count').text(this.value.length); });
  $('#reg').on('reset', function () { $('.err').text(''); $('.bad').removeClass('bad'); $('#count').text(0); });

  function check(id, ok, message) {
    $('#' + id).toggleClass('bad', !ok);
    $('#e-' + id).text(ok ? '' : message);
    return ok;
  }

  $('#reg').on('submit', function (e) {
    var val = function (id) { return $.trim($('#' + id).val()); };
    var dob = val('dob');
    var results = [
      check('name', /^[A-Za-z][A-Za-z .]{2,49}$/.test(val('name')), 'Letters only, at least 3'),
      check('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val('email')), 'Enter a valid email'),
      check('mobile', /^[6-9]\d{9}$/.test(val('mobile')), '10 digits starting with 6-9'),
      check('gender', $('[name=gender]:checked').length > 0, 'Select a gender'),
      check('dob', dob !== '' && new Date(dob) <= new Date(), 'Enter a valid date of birth'),
      check('course', val('course') !== '', 'Select a course'),
      check('address', val('address').length >= 10, 'At least 10 characters')
    ];
    if (results.indexOf(false) > -1) {
      e.preventDefault();
      $('html, body').animate({ scrollTop: $('.err').filter(function () { return $(this).text(); }).first().offset().top - 100 }, 300);
    }
  });
});
