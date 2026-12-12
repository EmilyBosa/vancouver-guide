const filters = document.querySelector(".filters");

if (filters) {
  const buttons = [...filters.querySelectorAll("[data-filter]")];
  const cards = [...document.querySelectorAll("[data-category]")];
  const results = document.querySelector("#results");

  filters.hidden = false;

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const category = button.dataset.filter;
      let count = 0;

      for (const option of buttons) {
        option.setAttribute("aria-pressed", String(option === button));
      }

      for (const card of cards) {
        const matches = category === "all" || card.dataset.category === category;
        card.hidden = !matches;
        count += Number(matches);
      }

      const noun = count === 1 ? "place" : "places";
      results.textContent = `Showing ${count} ${noun}.`;
    });
  }
}

const checklist = document.querySelector("#trip-checklist");

if (checklist) {
  const tasks = [...checklist.querySelectorAll('input[type="checkbox"]')];
  const status = document.querySelector("#checklist-status");
  const storageKey = "vancouver-guide-checklist";
  let canSave = true;

  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    if (Array.isArray(stored)) {
      for (const task of tasks) {
        task.checked = stored.includes(task.value);
      }
    }
  } catch {
    canSave = false;
  }

  function showProgress(count) {
    const storageMessage = canSave ? "" : " Progress could not be saved on this device.";
    status.textContent = `${count} of ${tasks.length} tasks complete.${storageMessage}`;
  }

  showProgress(tasks.filter(task => task.checked).length);

  checklist.addEventListener("change", () => {
    const completed = tasks.filter(task => task.checked).map(task => task.value);

    if (canSave) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(completed));
      } catch {
        canSave = false;
      }
    }

    showProgress(completed.length);
  });
}
