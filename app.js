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

  const grid = document.getElementById("door-grid");
  const dialog = document.getElementById("door-dialog");
  const closeButton = document.getElementById("close-dialog");
  const monthNames = ["januari", "februari", "mars", "april", "maj", "juni", "juli", "augusti", "september", "oktober", "november", "december"];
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
    button.setAttribute("aria-label", canOpen(day) ? "Öppna lucka " + day : "Lucka " + day + " är låst");
    const number = document.createElement("span");
    number.className = "door-number";
    number.textContent = String(day);
    button.append(number);
    const motif = document.createElement("span");
    motif.className = "door-motif";
    motif.textContent = canOpen(day) ? "✦" : "❄";
    button.append(motif);
    if (!canOpen(day)) {
      button.disabled = true;
      button.title = "Öppnas " + day + " december";
    } else {
      button.addEventListener("click", () => showDoor(day));
    }
    grid.append(button);
  });

  if (isDecember2026) {
    document.getElementById("calendar-note").textContent = "I dag är det " + now.getDate() + " " + monthNames[now.getMonth()] + ". Luckorna öppnas dag för dag.";
  } else if (isAfterCalendar) {
    document.getElementById("calendar-note").textContent = "Alla luckor är öppna – välkommen att kika in!";
  }

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();