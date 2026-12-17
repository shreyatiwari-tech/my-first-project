function addTask()
{
  let task=document.getElementBYID("taskinput").value;
  if (task==="")
  {
    alert("please enter a task!");
  }else{
    let li=document.getElement("li");
    li.textcontent=task;
    document.getElementBYID("tasklist").appendChild(li);
    document.getElementBYID("taskInput").value="";
  }
}
