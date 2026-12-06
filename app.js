(() => {
  const peopleByDoor = [
    ["Filip K", "Hala", "Victor"],
    ["Erica", "Anna P", "Tina", "Vaktmästaren Ulf", "Emelie"],
    ["Anders J", "Arthur", "Sofie", "Sebastian", "Ines"],
    ["Fredrik", "Köket"],
    ["Elin T", "Adam", "Catrin"],
    ["Åsa Eng", "Josefin"],
    [],
    [],
    ["Alexander", "Helena"],
    ["Filip S", "Amra"],
    ["Johanna Säv", "Felix"],
    ["Sara", "Anders A"],
    ["Mahlin", "Eva"],
    ["Elin K", "Veronica", "Therese"],
    ["Åsa Eric", "Frida", "Sofia"],
    ["Avi", "Anna E"],
    ["Helene", "Emma"],
    []
  ];

  // Exakt en klickyta för varje lucknummer 1–18.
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
    [17, 69.6, 16.2],
    [18, 26.2, 63.0]
  ];

  const grid = document.getElementById("door-grid");
  const dialog = document.getElementById("door-dialog");

  // Hämta kalenderdatum i svensk tidszon så att luckorna öppnas vid svensk midnatt.
  const dateParts = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Stockholm",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());

  const dateValue = {};
  dateParts.forEach(part => {
    dateValue[part.type] = part.value;
  });

  const year = Number(dateValue.year);
  const month = Number(dateValue.month);
  const today = Number(dateValue.day);
  const calendarYear = 2026;
  const isDecember2026 = year === calendarYear && month === 12;
  const isAfterCalendar = year > calendarYear || (year === calendarYear && month > 12);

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

  doors.forEach(([day, x, y]) => {
    const isAvailable = canOpen(day);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "door" + (isAvailable ? " is-open" : " is-locked");
    button.style.left = x + "%";
    button.style.top = y + "%";
    button.textContent = day;
    button.setAttribute("aria-label", isAvailable ? "Öppna lucka " + day : "Lucka " + day + " är låst");
    button.title = isAvailable ? "Öppna lucka " + day : "Lucka " + day + " öppnas " + day + " december";
    if (isAvailable) {
      button.addEventListener("click", () => showDoor(day));
    } else {
      button.disabled = true;
    }
    grid.append(button);
  });

  const note = document.getElementById("calendar-note");
  if (isDecember2026) {
    note.textContent = "I dag är det " + today + " december. Luckorna öppnas dag för dag.";
  } else if (isAfterCalendar) {
    note.textContent = "Alla luckor är öppna – välkommen att kika in!";
  } else {
    note.textContent = "En ny lucka öppnas varje dag i december.";
  }

  document.getElementById("close-dialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
})();