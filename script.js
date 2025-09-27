let usuario = "Juli";
let contra = "Juli2008";

let form = document.getElementById("form");
let msg = document.getElementById("msg");

form.addEventListener("submit", function(e){
  e.preventDefault();
  let u = document.getElementById("user").value;
  let p = document.getElementById("pass").value;

  if(u === usuario && p === contra){
    localStorage.setItem("usuario", u); // ← cambio aquí
    window.location = "bienvenida.html";
  } else {
    msg.textContent = "Datos malos";
  }
});