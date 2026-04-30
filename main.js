let input = document.querySelector(".input");
let submit = document.querySelector(".add");
let tasksDiv = document.querySelector(".tasks");
//empty array
let arrayOfTasks =[];
if(localStorage.getItem("tasks")){
    arrayOfTasks =JSON.parse(localStorage.getItem("tasks"));
}
//trigger get data from local storage
getDataFormLocalStorage();


//add Task
submit.onclick = function(){
    if(input.value !==""){
        addTaskToArray(input.value);
        input.value="";
    }
}
// click on task element 
  tasksDiv.addEventListener("click",(e)=>{
    if(e.target.classlist.contains("del")){

          deleteTaskWith(e.target.parentElement.getAttribute("data-id"));
        e.target.parentElement.remove();
    }

    if(e.target.parentElement.contains("task")){
      toggleStatusTaskWith(e.target.getAttribute("data-id"))

        e.target.classlist.toggle("done");

    }
  })
function  addTaskToArray(taskText){
    //Task Data
    const task={
        id:Date.now(),
        title: taskText,
        completed: false,
    };
    //push Task To Array Of Tasks
    arrayOfTasks.push(task);
    console.log( arrayOfTasks)
  // add task to page
  addElementToPageForm(arrayOfTasks);
  // add tasks to local storage
  addDataToLocalStorageFrom(arrayOfTasks);
  //for testing
 
}


function addElementToPageForm(arrayOfTasks) {
    tasksDiv.innerHTML = "";
    // looping for array of tasks
    arrayOfTasks.forEach((task) => {
        //Creat Main Div
        let div = document.createElement("div");
        div.className = "task";
        // check if task is done 
        if(task.completed){
             div.className = "task done ";
        }
        div.setAttribute("data-id", task.id);
        div.appendChild(document.createTextNode(task.title));
        tasksDiv.appendChild(div);
        // create delete button
        let span = document.createElement("span")
        span.className ="del";
        span.appendChild(document.createTextNode("Delete"));
        //append button to main div
        div.appendChild(span);
        console.log(div);
        // add task div to tasks container
        tasksDiv.appendChild(div);

    });
}
function addDataToLocalStorageFrom(arrayOfTasks){
    window.localStorage.setItem("tasks",JSON.stringify(arrayOfTasks));


}
function getDataFormLocalStorage(){
    let data = window.localStorage.getItem("tasks");
    if(data){
        let tasks =JSON.parse(data);
       addElementToPageForm(tasks);

    }
}
function deleteTaskWith(TaskId){
   //for(let i=0;i<arrayOfTasks.length;i++){
  //  console.log(`${arrayOfTasks[i].id} === ${TaskId}`)
  // }
  arrayOfTasks = arrayOfTasks.filter((task)=>task.id != TaskId);
  addDataToLocalStorageFrom(arrayOfTasks);
}
function toggleStatusTaskWith(TaskId){

  for(let i=0;i<arrayOfTasks.length;i++){
    if(arrayOfTasks[i].id == TaskId){
        arrayOfTasks[i].completed == false ? (arrayOfTasks[i].completed =true) :   (arrayOfTasks[i].completed =false) 

    }
    
  }
  addDataToLocalStorageFrom(arrayOfTasks);
}
