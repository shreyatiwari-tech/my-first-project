function addTask()
{
  const input=document.getElementBYID("taskInput");
  const tasklist=document.getElementBYID("taskInput");
  const task=input.value.trim();
  if (task==="")
  {
    alert("please enetr the task");
    return;
  }
    const li=document.createElement("li");
    li.textcontent=task;
    tasklist.appendChild(li);
    input.value="";
  }

