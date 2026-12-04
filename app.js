(() => {
  const peopleByDoor = [
    ["Filip K", "Hala", "Victor"],
    ["Erica", "Anna P", "Tina"],
    ["Anders J", "Arthur", "Sofie"],
    ["Fredrik", "Köket"],
    ["Elin T", "Adam", "Catrin"],
    ["Åsa Eng", "Josefin"],
    ["Sebastian", "Ines"],
    ["Vaktmästaren Ulf", "Emelie"],
    ["Alexander", "Helena"],
    ["Filip S", "Amra"],
    ["Johanna Säv", "Felix"],
    ["Sara", "Anders A"],
    ["Mahlin", "Eva"],
    ["Elin K", "Veronica"],
    ["Åsa Eric", "Frida"],
    ["Avi", "Anna E"],
    ["Helene", "Emma"],
    ["Therese", "Sofia"]
  ];

  // Positionerna följer de tryckta nummerskyltarna i kalenderbilden.
  // Bilden innehåller dubbla skyltar för 16 och 18; båda öppnar samma lucka.
  const doors = [
    [1, 32.0, 35.4],
    [2, 93.3, 35.5],
    [3, 56.5, 43.0],
    [4, 30.3, 19.8],
    [5, 11.5, 81.0],
    [6, 82.1, 15.2],
    [7, 14.3, 47.5],
    [8, 56.6, 63.0],
    [9, 15.0, 31.9],
    [10, 80.4, 34.7],
    [11, 41.3, 63.3],
    [12, 12.3, 13.5],
    [13, 41.3, 85.0],
    [14, 68.7, 35.0],
    [15, 45.3, 28.5],
    [16, 9.3, 64.0],
    [16, 67.5, 62.5],
    [17, 69.6, 16.2],
    [18, 26.2, 63.0],
    [18, 79.3, 63.0]
  ];

  const grid = document.getElementById("door-grid");
  const dialog = document.getElementById("door-dialog");

  function showDoor(day) {
    const people = peopleByDoor[day - 1];
    document.getElementById("dialog-date").textContent = "LUCKA " + day;
    document.getElementById("dialog-title").textContent = people.length === 1 ? "Dagens kollega" : "Dagens kollegor";
    const content = document.getElementById("dialog-content");
    content.replaceChildren();

    const intro = document.createElement("p");
    intro.textContent = "Dagens lucka är tillägnad:";
    content.append(intro);

    const list = document.createElement("ul");
    people.forEach(person => {
      const item = document.createElement("li");
      item.textContent = person;
      list.append(item);
    });
    content.append(list);

    const closing = document.createElement("p");
    closing.className = "closing";
    closing.textContent = "Tack för allt ni gör – hoppas ni får en riktigt fin dag! ❤️";
    content.append(closing);
    dialog.showModal();
  }

  doors.forEach(([day, x, y]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "door is-open";
    button.style.left = x + "%";
    button.style.top = y + "%";
    button.textContent = day;
    button.setAttribute("aria-label", "Öppna lucka " + day);
    button.title = "Öppna lucka " + day;
    button.addEventListener("click", () => showDoor(day));
    grid.append(button);
  });

  document.getElementById("calendar-note").textContent = "Alla 18 luckor är öppna – välj vilken du vill!";
  document.getElementById("close-dialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
})();
