
// database> npm start
const fetchApi=async (api)=>{
  const respone = await fetch(api);
  const data=await respone.json();
  return data;
}
fetchApi("http://localhost:3000/products")
  .then(data=>{
    const newArr=data.map((item)=>{
      return `
        <div class="product-item">
          <img src="${item.thumbnail}" />
          <h2 class="full-name">
            ${item.title}
          </h2>
          <h3>${item.price}</h3>
        </div>
      `
    })
    const htmls=newArr.join("");
    const productList=document.querySelector("#product-list");
    productList.innerHTML=htmls;
  })

  // const fullName=localStorage.getItem("fullName")
  // const test=document.querySelector("#test");
  // test.innerHTML=fullName;

  const currentMode=localStorage.getItem("mode");
  if(currentMode){
    const body=document.querySelector("#change-mode");
    body.classList.toggle(currentMode);
  }
  const buttonChange=document.querySelector("#change-mode");
  buttonChange.addEventListener("click",()=>{
    const body=document.querySelector("body");
    body.classList.toggle("dark");
    const currentMode=localStorage.getItem("mode");
    if(currentMode){
      localStorage.setItem("mode","");
    }
    else localStorage.setItem("mode","dark");
  })

  console.log(localStorage)