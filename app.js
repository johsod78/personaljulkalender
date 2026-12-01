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

  // Klickytorna ligger ovanpå de tryckta nummerskyltarna i julbybilden.
  const positions = [
    [31.5,36.5], // 1
    [11.5,82.5], // 2
    [30.5,16.5], // 3
    [26.0,63.0], // 4
    [67.5,36.5], // 5
    [81.5,16.0], // 6
    [56.0,65.0], // 7
    [14.5,31.0], // 8
    [93.0,34.0], // 9
    [10.0,64.0], // 10
    [80.0,34.0], // 11
    [12.5,14.0], // 12
    [41.0,85.0], // 13
    [84.0,14.0], // 14
    [14.0,49.0], // 15
    [67.5,50.0], // 16
    [45.0,27.0], // 17
    [41.0,64.0]  // 18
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
    button.title = canOpen(day) ? "Öppna lucka " + day : "Lucka " + day + " öppnas " + day + " december";
    if (!canOpen(day)) {
      button.disabled = true;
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