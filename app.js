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
  const positions = [
    [31.5,47.0],[69.2,15.5],[30.5,15.0],[67.5,48.0],[42.0,85.0],[13.0,47.0],
    [56.0,42.0],[93.0,33.0],[31.0,31.0],[56.0,63.0],[79.0,63.0],[10.5,63.0],
    [68.0,82.0],[25.0,63.0],[80.5,32.0],[68.0,32.0],[12.5,13.0],[45.5,27.0]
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

  peopleByDoor.forEach((people, index) => {
    const day = index + 1;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "door is-open";
    button.disabled = false;
    button.style.pointerEvents = "auto";
    button.style.cursor = "pointer";
    button.style.left = positions[index][0] + "%";
    button.style.top = positions[index][1] + "%";
    button.textContent = day;
    button.setAttribute("aria-label", "Öppna lucka " + day);
    button.title = "Öppna lucka " + day;
    button.addEventListener("click", () => showDoor(day));
    grid.append(button);
  });

  document.getElementById("calendar-note").textContent = "Alla 18 luckor är öppna – välj vilken du vill!";
  document.getElementById("close-dialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
})();