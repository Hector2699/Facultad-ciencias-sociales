// Año del footer y validación accesible del formulario.
"use strict";
document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
const form=document.querySelector("#consulta-form");
if(form){
 form.addEventListener("submit",event=>{
  event.preventDefault();
  form.classList.add("was-validated");
  const status=document.querySelector("#estado-form");
  if(!form.checkValidity()){
   status.textContent="Revisa los campos señalados antes de enviar.";
   status.setAttribute("role","alert");
   form.querySelector(":invalid")?.focus();
   return;
  }
  const nombre=document.querySelector("#nombre").value.trim();
  status.textContent=`¡Gracias, ${nombre}! El formulario de demostración fue validado. No se enviaron datos.`;
  status.setAttribute("role","status");
  form.reset();
  form.classList.remove("was-validated");
 });
}
