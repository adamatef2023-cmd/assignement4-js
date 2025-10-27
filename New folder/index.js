

 var signinEmail = document.getElementById('signinEmail')
  var signinPassword = document.getElementById('signinPassword')
  var signupName = document.getElementById('signupName')
  var signupEmail = document.getElementById('signupEmail');
  var signupPassword = document.getElementById('signupPassword');

  var incorrect = document.getElementById('incorrect');
  var correct = document.getElementById('correct');
  var  bade = document.getElementById('false');
  var good = document.getElementById('true');
  var bageOne = document.getElementById('bageOne');
  var bageTow = document.getElementById('bageTow');
  var home = document.getElementById('home');
  var username = document.getElementById('username');



var productList=[];
if (localStorage.getItem('product') !==null) {
   
   productList = JSON.parse(localStorage.getItem('product'));
  

}

  function login ()

   {
   
    
    if (validateGet(signinEmail)&&
  validateGet(signinPassword)) {
 
   for (var i= 0; i<productList.length; i++) {
    if (productList[i].Email!==signinEmail.value&&
      productList[i].Password!==signinPassword.value ) {
        alert("NOT EXIST");
        clearlogin();
      return;
    }
  
   }
   console.log(productList);
 
   clearlogin();
   
    good.classList.remove('d-none');
      bade.classList.add('d-none');
    
   setTimeout(() => {
    window.location.href="home.html"
   }, 2000);
      
    }else{
       bade.classList.remove('d-none');
      good.classList.add('d-none');
    }
      
  
 
}




  function clearForm() { 

    signupName.value = null;
   signupEmail.value = null;
   signupPassword.value = null;
   signupName.classList.remove('is-valid') ;
   signupEmail.classList.remove('is-valid') ;
   signupPassword.classList.remove('is-valid') ;
   
  
}
  function clearlogin() { 

    
   signinEmail.value = null;
   signinPassword.value = null;
  signinEmail.classList.remove("is-valid")
   signinPassword.classList.remove("is-valid")
  
}


function validateForm(element){

var regex = {
   signupPassword: /^[A-Z]\w{2,10}[\s-]?\w{0,10}$/,
    signupName: /^.{4,100}$/,
    signupEmail: /\S+@+\.+com+$/,
};
console.log(regex[element.id].test(element.value))


{if (regex[element.id].test(element.value))  {

   element.classList.add('is-valid');
    element.classList.remove('is-invalid');
    return true;
   
}else{

    element.classList.add('is-invalid');
    element.classList.remove('is-valid');
    return false;
   
}}

}
function validateGet(element){
var regex = {
   signinPassword: /^[A-Z]\w{2,10}[\s-]?\w{0,10}$/,
    signinEmail: /\S+@+\.+com+$/,
};
console.log(regex[element.id].test(element.value));
     
if (regex[element.id].test(element.value)) 
   {

   element.classList.add('is-valid');
    element.classList.remove('is-invalid');
    return true;
   
}else{

    element.classList.add('is-invalid');
    element.classList.remove('is-valid');
    return false;
   
}}
  

 function signUp ()

   {
    
    if (validateForm(signupName)&&
    validateForm(signupEmail)&&
  validateForm(signupPassword)) {
       var product= {
        Name:signupName.value,
      Email:signupEmail.value,
      Password:signupPassword.value,

   }
   for (var i= 0; i<productList.length; i++) {
    if (productList[i].Email===signupEmail.value) {
      alert ("alredy exist");
      return;
    }
    
   }
   productList.push(product);
   localStorage.setItem('product', JSON.stringify(productList));
   console.log(productList);
   clearForm();
   
    correct.classList.remove('d-none');
    incorrect.classList.add('d-none');

     setTimeout(() => {
    window.location.href="index.html"
   }, 2000);

    }else{
      incorrect.classList.remove('d-none');
      correct.classList.add('d-none');
    }
 
      
     
 
}
 


function addName() {
  
  
  for (var i = 0; i <productList.length; i++) {
  var enterName=`Welcome${productList[i].Name}`
    
  }
  
  username.innerHTML = enterName 
}
addName()




