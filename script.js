document.addEventListener('DOMContentLoaded', ()=>{
    const taskInput = document.querySelector("#task-input");
    const addTaskButton = document.querySelector("#add-task-button");
    const taskList = document.querySelector(".task-list");
    const emptyimg= document.querySelector(".empty-img")


    const toggleEmptyImg = () =>{
        emptyimg.style.display = taskList.children.length === 0 ? "block" : "none";
    }


    const addTaskfnc = (evt)=>{
        evt.preventDefault();
        const taskText = taskInput.value.trim();
        if(!taskInput){
            return ;
        }
        const li = document.createElement("li");
        li.textContent= taskText;
        taskList.appendChild(li);
        taskInput.value="";
        toggleEmptyImg();

    }

    addTaskButton.addEventListener("click", addTaskfnc)
    taskInput.addEventListener("keypress",(e) =>{
        if(e.key === 'Enter'){
            addTaskfnc(e);
        }
    })
    
})