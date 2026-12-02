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
  const positions = [
    [31.5,47.0],[69.2,15.5],[30.5,15.0],[67.5,48.0],[42.0,85.0],[13.0,47.0],
    [56.0,42.0],[93.0,33.0],[31.0,31.0],[56.0,63.0],[79.0,63.0],[10.5,63.0],
    [68.0,82.0],[25.0,63.0],[80.5,32.0],[68.0,32.0],[12.5,13.0],[45.5,27.0]
  ];
  const grid = document.getElementById("door-grid");
  const dialog = document.getElementById("door-dialog");
  const dateParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Stockholm", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date());
  const dateValue = {};
  dateParts.forEach(part => { dateValue[part.type] = part.value; });
  const year = Number(dateValue.year);
  const month = Number(dateValue.month);
  const today = Number(dateValue.day);
  const isDecember2026 = year === 2026 && month === 12;
  const isAfterCalendar = year > 2026 || (year === 2026 && month > 12);
  function canOpen(day) {
    if (isAfterCalendar) return true;
    return isDecember2026 && today >= day;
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
    button.className = "door" + (canOpen(day) ? " is-open" : " is-locked");
    button.style.left = positions[index][0] + "%";
    button.style.top = positions[index][1] + "%";
    button.setAttribute("aria-label", canOpen(day) ? "Öppna lucka " + day : "Lucka " + day + " är låst");
    button.title = canOpen(day) ? "Öppna lucka " + day : "Lucka " + day + " öppnas " + day + " december";
    if (!canOpen(day)) button.disabled = true;
    else button.addEventListener("click", () => showDoor(day));
    grid.append(button);
  });
  if (isDecember2026) {
    document.getElementById("calendar-note").textContent = "I dag är det " + today + " december. Luckorna öppnas dag för dag.";
  } else if (isAfterCalendar) {
    document.getElementById("calendar-note").textContent = "Alla luckor är öppna – välkommen att kika in!";
  }
  document.getElementById("close-dialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
})();