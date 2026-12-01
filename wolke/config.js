/* Einstellungen der Wortwolke. Hier können Frage und Überschriften geändert werden.
   KANAL nur ändern, wenn eine ganz neue Wolke (z. B. für eine andere Fortbildung) gewünscht ist.
   Mit ?k=NAME an der Adresse lässt sich ebenfalls ein eigener Kanal wählen. */
window.WOLKE = {
  FRAGE: "Ihr erster Gedanke nach der Lesung",
  HINWEIS: "Welche Chancen, welche Risiken von KI kommen Ihnen in den Sinn? Ein Stichwort pro Feld genügt.",
  CHANCEN: "Chancen",
  RISIKEN: "Risiken",
  KANAL: "phfobi-wolke-xvr0ks1bqk",
  DIENST: "https://ntfy.sh"
};
(function(){
  var k = new URLSearchParams(location.search).get("k");
  if (k && /^[A-Za-z0-9_-]{6,60}$/.test(k)) window.WOLKE.KANAL = "phfobi-wolke-" + k;
})();
