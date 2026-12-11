// Mobile menu
(function () {
    var b = document.getElementById("burger"), m = document.getElementById("menu");
    b.addEventListener("click", function () {
        var open = m.classList.toggle("open");
        b.setAttribute("aria-expanded", open);
    });
    m.addEventListener("click", function (e) {
        if (e.target.tagName === "A") { m.classList.remove("open"); b.setAttribute("aria-expanded", "false"); }
    });
})();

// Editor tabs
(function () {
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));
    function select(t) {
        tabs.forEach(function (x) {
            var on = x === t;
            x.setAttribute("aria-selected", on);
            x.tabIndex = on ? 0 : -1;
            document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
        });
        t.focus();
    }
    tabs.forEach(function (t, i) {
        t.addEventListener("click", function () { select(t); });
        t.addEventListener("keydown", function (e) {
            if (e.key === "ArrowRight") select(tabs[(i + 1) % tabs.length]);
            if (e.key === "ArrowLeft") select(tabs[(i + tabs.length - 1) % tabs.length]);
        });
    });
})();

// Typing line
(function () {
    var el = document.getElementById("typed");
    var roles = ["Python developer", "Django developer", "full stack developer"];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var r = 0, c = roles[0].length, del = true;
    function tick() {
        var w = roles[r];
        if (del) { c--; } else { c++; }
        el.textContent = w.slice(0, c);
        var d = del ? 45 : 85;
        if (!del && c === w.length) { del = true; d = 1800; }
        else if (del && c === 0) { del = false; r = (r + 1) % roles.length; d = 300; }
        setTimeout(tick, d);
    }
    setTimeout(tick, 2200);
})();

// Hero glow follows the pointer
(function () {
    var h = document.getElementById("home");
    h.addEventListener("pointermove", function (e) {
        var r = h.getBoundingClientRect();
        h.style.setProperty("--mx", (e.clientX - r.left) + "px");
        h.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
})();

// Copy email
(function () {
    var b = document.getElementById("copy"), s = document.getElementById("copied");
    b.addEventListener("click", function () {
        var v = b.getAttribute("data-email");
        function done() { s.textContent = "Email address copied."; setTimeout(function () { s.textContent = ""; }, 2500); }
        if (navigator.clipboard) { navigator.clipboard.writeText(v).then(done, function () { s.textContent = v; }); }
        else { s.textContent = v; }
    });
})();

// Reveal sections once
(function () {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var els = document.querySelectorAll(".sec .wrap > *");
    els.forEach(function (e) { e.classList.add("rv"); });
    var io = new IntersectionObserver(function (en) {
        en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
    }, { threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
})();

document.getElementById("year").textContent = new Date().getFullYear();
