(function () {
  "use strict";
  var sub = window.location.pathname.replace(/^\/+/, "");
  if (sub === "index.html") sub = "";
  window.location.replace(
    "https://deediaoyeh.github.io/personal-site/" +
      sub +
      window.location.search +
      window.location.hash
  );
})();
