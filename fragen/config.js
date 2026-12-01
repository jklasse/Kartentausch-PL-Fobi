/* Einstellungen der Fragenwand. Hier kann die Überschrift geändert werden.
   KANAL nur ändern, wenn eine ganz neue Fragenwand (z. B. für eine andere Fortbildung) gewünscht ist.
   Mit ?k=NAME an der Adresse lässt sich ebenfalls ein eigener Kanal wählen. */
window.FRAGEN = {
  TITEL: "Ihre Fragen an diese Fortbildung",
  HINWEIS: "Welche Frage zu KI möchten Sie in dieser Fortbildung für sich klären?",
  KANAL: "phfobi-fragen-ev8t67q82p",
  DIENST: "https://ntfy.sh"
};
(function(){
  var k = new URLSearchParams(location.search).get("k");
  if (k && /^[A-Za-z0-9_-]{6,60}$/.test(k)) window.FRAGEN.KANAL = "phfobi-fragen-" + k;
})();
