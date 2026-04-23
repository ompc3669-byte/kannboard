div.innerHTML = `
  <strong>${task.text}</strong>
  <br>
  <small>📅 ${task.due || "No date"}</small>
  <br>
  <span style="font-size:12px;opacity:0.7;">Priority: ${task.priority}</span>
  <br>
  <button onclick="deleteTask('${col}', ${task.id})">Delete</button>
`;
