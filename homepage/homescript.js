const monthYear = document.getElementById("monthYear");
const calendarDays = document.getElementById("calendarDays");
const prevMonthBtn = document.getElementById("prevMonth");
const nextMonthBtn = document.getElementById("nextMonth");
const selectedDateHeading = document.getElementById("selectedDate");

let today = new Date();
let currentMonth = today.getMonth(); // 0-11
let currentYear = today.getFullYear();

function renderCalendar(month, year) {
  calendarDays.innerHTML = ""; // clear old days
  const firstDay = new Date(year, month, 1).getDay(); // weekday of 1st
  const daysInMonth = new Date(year, month + 1, 0).getDate(); // total days

  // Set header text
  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];
  monthYear.textContent = `${monthNames[month]} ${year}`;

  // Create empty slots for days before 1st
  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement("div");
    calendarDays.appendChild(empty);
  }

  // Create day cells
  for (let d = 1; d <= daysInMonth; d++) {
    const day = document.createElement("div");
    day.textContent = d;

    // highlight today
    if (
      d === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    ) {
      day.classList.add("today");
      selectedDateHeading.textContent = `Tasks for ${d} ${monthNames[month]}`;
    }

    // click event
    day.addEventListener("click", () => {
      // Remove previous selection
      document.querySelectorAll(".calendar-grid div").forEach(el =>
        el.classList.remove("today")
      );
      day.classList.add("today");
      selectedDateHeading.textContent = `Tasks for ${d} ${monthNames[month]}`;
    });

    calendarDays.appendChild(day);
  }
}

// Month navigation
prevMonthBtn.addEventListener("click", () => {
  currentMonth--;
  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  }
  renderCalendar(currentMonth, currentYear);
});

nextMonthBtn.addEventListener("click", () => {
  currentMonth++;
  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }
  renderCalendar(currentMonth, currentYear);
});

// Init
renderCalendar(currentMonth, currentYear);

const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Add new task
addTaskBtn.addEventListener("click", () => {
  const li = document.createElement("li");
  li.innerHTML = `
    <span>New Task</span>
    <div class="task-actions">
      <button class="done">✔</button>
      <button class="failed">✖</button>
      <button class="more">⋮</button>
    </div>
  `;
  taskList.appendChild(li);
});

// Handle three-dot menu
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("more")) {
    // Close old menus
    document.querySelectorAll(".task-menu").forEach(menu => menu.remove());

    // Create menu
    const menu = document.createElement("div");
    menu.classList.add("task-menu");
    menu.innerHTML = `
      <button type="button" class="task-option edit">Edit</button>
      <button type="button" class="task-option delete">Delete</button>
    `;
    document.body.appendChild(menu);

    // Position to LEFT of button
    const rect = e.target.getBoundingClientRect();
    menu.style.top = rect.top + window.scrollY + "px";
    menu.style.left = (rect.left + window.scrollX - menu.offsetWidth - 8) + "px";

    // Delete action
    menu.querySelector(".delete").addEventListener("click", () => {
      e.target.closest("li").remove();
      menu.remove();
    });
  } else {
    document.querySelectorAll(".task-menu").forEach(menu => menu.remove());
  }
});


//Task Done/Failed Logic
// Handle Done & Failed buttons
document.addEventListener("click", (e) => {
  const task = e.target.closest("li");
  if (!task) return;

  // DONE clicked
  if (e.target.classList.contains("done")) {
    // Change background
    task.style.background = "rgba(0, 200, 0, 0.3)";

    // Remove action buttons
    task.querySelector(".done").remove();
    task.querySelector(".failed").remove();

    // Add status tag
    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const status = document.createElement("span");
    status.classList.add("task-status", "done-status");
    status.textContent = `✅ Completed at ${timestamp}`;
    // task.appendChild(status);    //Removed due to more button went to center
    task.querySelector("span").after(status); //Added this instead

  }

  // FAILED clicked
  if (e.target.classList.contains("failed")) {
    // Change background
    task.style.background = "rgba(200, 0, 0, 0.3)";

    // Remove action buttons
    task.querySelector(".done").remove();
    task.querySelector(".failed").remove();

    // Add status tag
    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const status = document.createElement("span");
    status.classList.add("task-status", "failed-status");
    status.textContent = `❌ Failed at ${timestamp}`;
    // task.appendChild(status);
    task.querySelector("span").after(status);

  }
});
//Jump Date
const jumpDate = document.getElementById("jumpDate");

jumpDate.addEventListener("change", () => {
  const selected = new Date(jumpDate.value);
  if (selected instanceof Date && !isNaN(selected)) {
    currentMonth = selected.getMonth();
    currentYear = selected.getFullYear();
    renderCalendar(currentMonth, currentYear);
  }
});


// Populate years 2025–2050
for (let y = 2025; y <= 2050; y++) {
  let option = document.createElement("option");
  option.value = y;
  option.textContent = y;
  yearPicker.appendChild(option);
}

// Set current year as default
yearPicker.value = currentDate.getFullYear();

// Update calendar when year changes
yearPicker.addEventListener("change", () => {
  currentDate.setFullYear(parseInt(yearPicker.value));
  renderCalendar();
});
