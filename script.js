function addTask(){
    task=taskInput.value
    console.log(task);
    if(task==''){
        alert('please fill the form')
    }else{
     //add to list
     let li=document.createElement('li')
     li.innerHTML=`
     <div class=" me-5 ">
     <img class="me-4" src="https://cdn-icons-png.flaticon.com/128/4315/4315445.png" width="30px" height="30px" alt="">
      ${task}
      <button class="btn ms-5 mx-5" onclick="editTask(this)"><img  class="" src="https://cdn-icons-png.flaticon.com/128/3756/3756600.png" width="30px" height="30px" alt=""></button> 
      <button class="btn ms-5 mx-5" onclick="deletTask(this)"><img  class="" src="https://cdn-icons-png.flaticon.com/128/14464/14464813.png" width="30px" height="30px" alt=""></botton>
      </div>`
     taskList.appendChild(li)
     taskInput.value=""
    }
}
function editTask(button){
    console.log(button);
    li=button.parentNode
    console.log(li);
    console.log(li.childNodes[2]);
    currentText=li.childNodes[2].textContent
    console.log(currentText);
    // prompt("enter task" ,currentText)
    // prompt("Enter")
    newText=prompt("enter task" ,currentText)
    if(newText){
        li.childNodes[2].textContent=newText
    }
}
function deletTask(button){
    console.log(button);
    console.log(button.closest("li"));
    let li=button.closest("li")
    li.remove()
}