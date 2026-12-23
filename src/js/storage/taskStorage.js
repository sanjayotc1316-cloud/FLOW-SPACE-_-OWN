import { renderUpcomingTasks } from "../modules/dashboard/dashboard";
import { saveData } from "./localStorage";
import { getData } from "./localStorage";
import { removeData } from "./localStorage";

export function saveTasks(tasks){
    saveData("flowspace_tasks",tasks)
}

export function loadTasks(){
    let tasks = getData("flowspace_tasks")

    return tasks ?? [];
}