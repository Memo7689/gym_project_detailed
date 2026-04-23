/* Auth gate + smooth page transitions. Must load before base.js. */
(function(){
  var page = (location.pathname.split('/').pop() || 'home.html').toLowerCase();
  var publicPages = ['signin.html','signup.html','index.html',''];
  var user = localStorage.getItem('gym_current_user');
  if (publicPages.indexOf(page) === -1 && (!user || user === 'null')){
    location.replace('signin.html');
    return;
  }
  // Smooth transitions: fade out before navigating to another internal page
  document.addEventListener('click', function(e){
    var a = e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || a.target === '_blank') return;
    if (a.id === 'logout-link') return;
    e.preventDefault();
    document.body.classList.add('is-leaving');
    setTimeout(function(){ window.location.href = href; }, 220);
  });
})();
