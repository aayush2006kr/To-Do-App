document.addEventListener('DOMContentLoaded', ()=>{
    const taskInput = document.querySelector("#task-input");
    const addTaskButton = document.querySelector("#add-task-button");
    const taskList = document.querySelector(".task-list");
    const emptyimg= document.querySelector(".empty-img")
    

    const toggleEmptyImg = () =>{
        emptyimg.style.display = taskList.children.length === 0 ? "block" : "none";
    }

    const saveTaskToLocalStorage = () =>{
        const allTasks = [];
        document.querySelectorAll("li").forEach((li)=>{
            allTasks.push({
               text: li.querySelector("span").textContent.trim(),
               completed: li.classList.contains("completed")
            });
        })

        localStorage.setItem("tasks", JSON.stringify(allTasks));

    }

    const loadTaskFromLocalStorage =()=>{
        const savedTasks = JSON.parse(localStorage.getItem("tasks" || []));
        savedTasks.forEach((li)=>{
            addTaskfnc(li.text,li.completed);
        })
    }


    const addTaskfnc = (text, completed=false)=>{
       
        const taskText = (text || taskInput.value).trim();
        if(!taskText){
            return ;
        }
        const li = document.createElement("li");
       
            li.innerHTML=`
        <input type="checkbox" class="checkbox" ${completed ? "checked" :"" }>
        <span> ${taskText} </span>
        <div class="task-buttons">
        <button class="edit-btn">
        <i class="fa-solid fa-pen"></i>
        </button>

        <button class="delete-btn">
        <i class="fa-solid fa-trash"></i>
        </button>
        </div>
        `;
        taskList.appendChild(li);
        taskInput.value="";
        toggleEmptyImg();
        saveTaskToLocalStorage();

        const editBtn= li.querySelector(".edit-btn");
        const chbox= li.querySelector(".checkbox");

        if(completed){
           li.classList.add("completed");
           editBtn.disabled = true;
           editBtn.style.opacity="0.5";
           editBtn.style.pointerEvents = "none";
        }
        chbox.addEventListener("change",()=>{
            const isChecked = chbox.checked;
            li.classList.toggle("completed",isChecked);
            editBtn.disabled = isChecked;
            editBtn.style.opacity = isChecked ? "0.5" : "1";
            editBtn.style.pointerEvents = isChecked? "none" : "auto";
            saveTaskToLocalStorage();
        })

        editBtn.addEventListener("click",()=>{
            if(!chbox.checked){
                taskInput.value= li.querySelector("span").textContent;
                li.remove();
                toggleEmptyImg();
                saveTaskToLocalStorage();

            }
        })
        
        const deleteBtn= li.querySelector(".delete-btn");
        deleteBtn.addEventListener("click",()=>{
            li.remove();
            toggleEmptyImg();
            saveTaskToLocalStorage();
        })

        

    }

    addTaskButton.addEventListener("click", (e) => {
    e.preventDefault();
    addTaskfnc();
    })
    taskInput.addEventListener("keydown",(e) =>{
        if(e.key === 'Enter'){
            e.preventDefault();
            addTaskfnc();
        }
    })

   
    loadTaskFromLocalStorage();
    
})