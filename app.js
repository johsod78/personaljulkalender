(() => {
  const peopleByDoor = [
    ["Filip K", "Hala", "Victor"],
    ["Erica", "Anna P", "Tina"],
    ["Anders J", "Arthur", "Sofie"],
    ["Fredrik", "Köket"],
    ["Elin T", "Adam"],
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
  // Same scattered positions as the original matte calendar illustration.
  const positions = [
    [31.5,47.2],[68.8,15.5],[29.7,19.3],[67.5,48.2],[41.7,84],[13.1,46.5],
    [56.2,44.9],[93.5,33.8],[31.1,33.8],[56.3,62.8],[79.1,62.3],[9.1,63.4],
    [67.8,77],[24.8,61.4],[80.1,33.8],[67.7,35.8],[12.5,13.6],[45.7,27.5]
  ];
  const grid = document.getElementById("door-grid");
  const dialog = document.getElementById("door-dialog");
  const now = new Date();
  const isDecember2026 = now.getFullYear() === 2026 && now.getMonth() === 11;
  const isAfterCalendar = now.getFullYear() > 2026 || (now.getFullYear() === 2026 && now.getMonth() > 11);
  function canOpen(day) {
    if (isAfterCalendar) return true;
    return isDecember2026 && now.getDate() >= day;
  }
  function showDoor(day) {
    const people = peopleByDoor[day - 1];
    document.getElementById("dialog-date").textContent = "LUCKA " + day + " • DECEMBER 2026";
    document.getElementById("dialog-title").textContent = people.length === 1 ? "Dagens kollega" : "Dagens kollegor";
    const content = document.getElementById("dialog-content");
    content.replaceChildren();
    const intro = document.createElement("p");
    intro.textContent = "Dagens lucka är tillägnad:";
    content.append(intro);
    const list = document.createElement("ul");
    people.forEach((person) => {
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
    button.className = "door" + (canOpen(day) ? " is-open" : " is-locked");
    button.style.left = positions[index][0] + "%";
    button.style.top = positions[index][1] + "%";
    button.setAttribute("aria-label", canOpen(day) ? "Öppna lucka " + day : "Lucka " + day + " är låst");
    button.textContent = String(day);
    if (!canOpen(day)) {
      button.disabled = true;
      button.title = "Öppnas " + day + " december";
    } else {
      button.addEventListener("click", () => showDoor(day));
    }
    grid.append(button);
  });
  if (isDecember2026) {
    document.getElementById("calendar-note").textContent = "I dag är det " + now.getDate() + ". Luckorna öppnas dag för dag.";
  } else if (isAfterCalendar) {
    document.getElementById("calendar-note").textContent = "Alla luckor är öppna – välkommen att kika in!";
  }
  document.getElementById("close-dialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();