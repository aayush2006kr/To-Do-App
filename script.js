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
        if(!taskText){
            return ;
        }
        const li = document.createElement("li");
       
            li.innerHTML=`
        <input type="checkbox" class="checkbox">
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

        const editBtn= li.querySelector(".edit-btn");
        const chbox= li.querySelector(".checkbox");
        editBtn.addEventListener("click",()=>{
            if(!chbox.checked){
                taskInput.value= li.querySelector("span").textContent;
                li.remove();
                toggleEmptyImg();

            }
        })
        
        const deleteBtn= li.querySelector(".delete-btn");
        deleteBtn.addEventListener("click",()=>{
            li.remove();
            toggleEmptyImg();
        })

        

    }

    addTaskButton.addEventListener("click", addTaskfnc)
    taskInput.addEventListener("keypress",(e) =>{
        if(e.key === 'Enter'){
            addTaskfnc(e);
        }
    })

   

    
})