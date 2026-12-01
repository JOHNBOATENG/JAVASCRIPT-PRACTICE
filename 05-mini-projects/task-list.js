const tasks = ["Study JavaScript", "Practice loops", "Take a break"];

function addTask(taskList, task) {
  if (typeof task !== "string" || task.trim() === "") {
    throw new Error("Task must be a non-empty string.");
  }
  taskList.push(task.trim());
}

function printTasks(taskList) {
  let index = 0;
  while (index < taskList.length) {
    console.log(`${index + 1}. ${taskList[index]}`);
    index++;
  }
}

addTask(tasks, "Build a small project");
printTasks(tasks);
