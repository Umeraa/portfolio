const form=document.querySelector(".contact-form");
if(form){
 const button=form.querySelector('button[type="submit"]'),status=document.getElementById("contact-status");
 let sending=false;
 const show=(message,state)=>{status.dataset.state=state;status.textContent=message;};
 form.addEventListener("submit",async event=>{
  event.preventDefault();if(sending)return;
  sending=true;button.disabled=true;button.textContent="Sending…";form.setAttribute("aria-busy","true");show("Sending your message…","pending");
  try{
   const response=await fetch(form.action,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(Object.fromEntries(new FormData(form)))});
   const result=await response.json();
   if(response.ok&&result.success===true){form.reset();show("Message sent successfully. Thank you for reaching out!","success");}
   else{show("Your message could not be sent. Please try again or email me directly.","error");}
  }catch(error){show("Unable to confirm delivery. Please check your connection or email me directly.","error");}
  finally{sending=false;button.disabled=false;button.textContent="Send message";form.removeAttribute("aria-busy");}
 });
}