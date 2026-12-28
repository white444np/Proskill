// Header shrinks after scrolling. Two thresholds stop it flickering.
(function () {
    "use strict";
    var nav = document.querySelector('.ps-navbar');
    if (!nav) return;
    function update() {
        var y = window.pageYOffset;
        var shrunk = nav.classList.contains('is-shrunk');
        if (!shrunk && y > 140) nav.classList.add('is-shrunk', 'shadow-sm');
        else if (shrunk && y < 40) nav.classList.remove('is-shrunk', 'shadow-sm');
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
})();
