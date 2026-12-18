function addTask()
{
  const input=document.getElementByID("taskinput");
  const tasklist=document.getElementByID("tasklist");
  const task=input.value.trim();
  if (task==="")
  {
    alert("please enetr the task");
    return;
  }
    const li=document.createElement("li");
    li.textContent=task;
    tasklist.appendChild(li);
    input.value="";
  }

