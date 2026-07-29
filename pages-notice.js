(() => {
  const target = new URL("https://portcomfort.37.220.80.232.nip.io/");
  target.search = window.location.search;
  target.hash = window.location.hash;
  window.location.replace(target.toString());
})();
