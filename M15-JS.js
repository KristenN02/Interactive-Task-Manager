 
 const taskInput = document.getElementById('task');
    const prioritySelect = document.getElementById('priority');
    const importantCheck = document.getElementById('importantCheck');
    const taskList = document.getElementById('taskList');
    var idCount = 0;
            
    

    var taskObject = [
                
                ];
                
        document.getElementById("taskForm").addEventListener("submit", function(event) {

            event.preventDefault();
            var taskInputValue = taskInput.value;
            var prioritySelectValue = prioritySelect.value;
            var importantValue = importantCheck.checked;
                                   
            var dateNow = new Date();
            var idCounter = idCount++

            if (taskInputValue === ""){
               alert("Invalid Input");
               return;
            }

            taskObject.push(
                {
                    id: idCounter,
                    task: taskInputValue,
                    priority: prioritySelectValue,
                    isImportant: importantValue,
                    isCompleted: false,
                    date: dateNow.toLocaleDateString()
                }
            )
            
           
            
            taskCreate();
        })


        function taskCreate() {

            taskList.innerHTML="";

            for (i in taskObject){

                
                
                taskList.innerHTML+=`<div class="taskItem" id = ${taskObject[i].id}>
                <input type="checkbox" class="check" id = ${taskObject[i].id}> Task:  ${taskObject[i].task} - Priority Level:  ${taskObject[i].priority} - ${taskObject[i].date}  <button class = "deleteItem" id = ${taskObject[i].id}>Delete</buttton> </div>`+"</br>";

                console.log(JSON.stringify(taskObject));
               
                
              
                if (taskObject[i].isImportant){

                    document.getElementById(`${taskObject[i].id}`).style.color="red";
                    

             

           
            }
          
        }
          
           
            
            
        }

            taskList.addEventListener("click", function(event){

            if (event.target.classList.contains("deleteItem")){
                
                var taskIdDel = Number(event.target.id);
                var index = taskObject.findIndex(function(task){
                  return  task.id===taskIdDel;

                })

                console.log(JSON.stringify(taskObject));
                taskObject.splice(index,1);
                taskCreate();
                
                
            }
           })    
         
           taskList.addEventListener("change", function(event){

            if (event.target.classList.contains("check")){
                
                var taskId = event.target.id;
                console.log(JSON.stringify(taskObject));

                document.getElementById(taskId).style.textDecoration = "line-through";
    
                
            }
           })
                
        

        
            