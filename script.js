function addtask()
{
  let task=document.getElementBYID("taskinput").value;
  if (task==="")
  {
    alert("please enter a task!");
  }else{
    alert("your task is:" +task):
  }
}
