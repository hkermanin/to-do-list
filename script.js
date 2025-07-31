const addBtn = document.querySelector("#add-btn");
const addInput = document.querySelector("#add-input");
const ul = document.querySelector("ul");
const tasknumber = document.querySelector('.footer p');
const delBtn = document.querySelector('.footer button');
let addList = [];

addBtn.addEventListener("click", add);

addInput.addEventListener('keydown',(e)=>{
  if(e.key==='Enter' && e.target.value!=0){
    add();
  }
})

addInput.addEventListener('keyup',(e)=>{
  if(e.target.value!=0){
   addBtn.classList.add('active'); 
  }else{
    addBtn.classList.remove('active');
  }
})

delBtn.addEventListener('click',()=>{
  addList = [];
  todo();
})


function add() {
  addList.push(addInput.value);
  addInput.value = "";
  addBtn.classList.remove('active');
  todo();
}

function todo() {
  ul.innerHTML = "";
  addList.forEach((t, i) => {
    let li = document.createElement("li");
    li.innerHTML = `<p>${t}</p> <button onclick="defn(${i})">حذف</button>`;
    ul.append(li);
  });

  if(addList.length>0){
    delBtn.classList.add('active');
  }else{
    delBtn.classList.remove('active');
  }
  
  tasknumber.textContent = `شما ${addList.length} کار برای انجام دادن دارید.`
}

function defn(i) {
  const newAddList = addList.filter((task, ii) => {
    return ii !== i;
  });
  addList = newAddList;
  todo();
}
