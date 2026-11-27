(function() {
  var firstYear = 2021;
  var years = new Date().getFullYear() - firstYear;
  var label = years + '+ years';
  document.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]').forEach(function(m) {
    if (m.content) m.content = m.content.replace(/\d+\+ years/, label);
  });
  var ld = document.querySelector('script[type="application/ld+json"]');
  if (ld) {
    ld.textContent = ld.textContent.replace(/\d+\+ years/, label);
  }
})();
