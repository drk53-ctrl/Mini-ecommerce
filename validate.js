function validateRegister(){
let name=document.getElementById('rname').value;
let email=document.getElementById('remail').value;
let pass=document.getElementById('rpass').value;
let err=document.getElementById('rerror');

if(name==''||email==''||pass==''){
err.innerText='All fields are required';
return false;
}

if(!email.includes('@')){
err.innerText='Enter a valid email';
return false;
}

if(pass.length<6){
err.innerText='Password must be at least 6 characters';
return false;
}
alert('Registration successful!');
document.getElementById('rname').value='';
document.getElementById('remail').value='';
document.getElementById('rpass').value='';
err.innerText='';
return false;
}

function validateLogin(){
let email=document.getElementById('lemail').value;
let pass=document.getElementById('lpass').value;
let err=document.getElementById('lerror');

if(email==''||pass==''){
err.innerText='All fields are required';
return false;
}

if(!email.includes('@')){
err.innerText='Invalid email';
return false;
}

alert('Login successful!');
document.getElementById('lemail').value='';
document.getElementById('lpass').value='';
err.innerText='';document.getElementById('lemail').value='';
document.getElementById('lpass').value='';
err.innerText='';
return false;
}

function reportIssue(){
let issue=document.getElementById('issue').value;
let err=document.getElementById('reporterror');

if(issue==''){
err.innerText='Please describe your issue';
return false;
}
alert('Thank you! Your issue has been reported.');
document.getElementById('issue').value='';
err.innerText='';
return false;
}
