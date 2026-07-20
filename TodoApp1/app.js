const inputField=document.querySelector("#taskInput");
const addButton=document.querySelector("#input-button");
const emptyMessage=document.querySelector("#empty-message");
const taskList=document.querySelector("#task-list");

let editingSpan=null;
// let tasks=[];
let tasks=JSON.parse(localStorage.getItem("tasks")) || [];

function createTask(task){
     const li=document.createElement('li');
    // li.textContent=task;
    const checkbox=document.createElement("input");
    checkbox.type="checkbox";
   

    const span=document.createElement("span");
    span.textContent=task;


    const EditButton=document.createElement("button");
    EditButton.textContent="Edit";
    

    const deleteButton=document.createElement("button");
    deleteButton.textContent="Delete";
    

    deleteButton.addEventListener('click',function(){
        li.remove()
        const index=tasks.indexOf(span.textContent);
        // console.log(index);  
        tasks.splice(index,1);
         localStorage.setItem("tasks", JSON.stringify(tasks));
        if(taskList.children.length===0){
            emptyMessage.style.display="block";
        }
    })

    checkbox.addEventListener('change',function(){

        if(checkbox.checked){
            span.classList.add("completed");
        }
        else{
            span.classList.remove("completed");
        }
        // console.log(checkbox.checked)
    })

    EditButton.addEventListener('click',function(){
        taskInput.value=span.textContent;
        editingSpan=span;
        addButton.textContent="updated task"
        // console.log(editingSpan);
    })



     li.appendChild(checkbox);
     li.appendChild(span);
     li.appendChild(EditButton);
     li.appendChild(deleteButton);
    taskList.appendChild(li);


     emptyMessage.style.display="none";

}

tasks.forEach(function(task) {
    createTask(task);
});


addButton.addEventListener('click',function(){

    const task=taskInput.value.trim();
    
     if(task=== ""){
        alert("please enter the valid task");
        return;
    }

    


    if(editingSpan!==null){
    editingSpan.textContent=task;
    editingSpan=null;
    taskInput.value="";
    addButton.textContent="Add Task";
    return;
}

     tasks.push(task);
     localStorage.setItem("tasks",JSON.stringify(tasks));
    //  console.log(tasks);

     createTask(task);
   
    taskInput.value="";
     

   
})

taskInput.addEventListener("keydown", function (event){
       // console.log(event.key);

       if( event.key === "Enter"){
          addButton.click();
       }
    })