const cuts=[["Degradê (Fade)","degrade","Transição suave nas laterais e acabamento preciso.","photo-1621605815971-fbc98d665033","R$ 45,00"],["Low Fade","degrade","Degradê baixo, discreto e elegante.","photo-1599351431202-1e0f0137899a","R$ 45,00"],["Mid Fade","degrade","Equilíbrio entre clássico e moderno.","photo-1503951914875-452162b0f3f1","R$ 45,00"],["High Fade","degrade","Laterais mais altas para um visual marcante.","photo-1622286342621-4bd786c2447c","R$ 45,00"],["Taper Fade","degrade","Acabamento gradual nas costeletas e nuca.","photo-1621605815971-fbc98d665033","R$ 45,00"],["Corte Americano","moderno","Topo texturizado e laterais alinhadas.","photo-1599351431202-1e0f0137899a","R$ 45,00"],["Corte Social","classico","Visual alinhado para todas as ocasiões.","photo-1503327431567-3ab5e6e79140","R$ 45,00"],["Corte Militar","classico","Prático, baixo e cheio de personalidade.","photo-1503951914875-452162b0f3f1","R$ 40,00"],["Corte na Tesoura","classico","Caimento natural e acabamento personalizado.","photo-1599351431202-1e0f0137899a","R$ 50,00"],["Buzz Cut","moderno","Corte curto e uniforme, de baixa manutenção.","photo-1622286342621-4bd786c2447c","R$ 40,00"],["Mullet","moderno","Um clássico repaginado e cheio de atitude.","photo-1503327431567-3ab5e6e79140","R$ 50,00"],["Moicano","moderno","Laterais marcadas e destaque no topo.","photo-1621605815971-fbc98d665033","R$ 50,00"],["Freestyle","moderno","Riscos e desenhos personalizados no corte.","photo-1599351431202-1e0f0137899a","A partir de R$ 55,00"],["Corte infantil","infantil","Estilo e cuidado para os pequenos.","photo-1503951914875-452162b0f3f1","R$ 35,00"]];
const grid=document.getElementById("cutGrid");
function renderCuts(filter="todos"){grid.replaceChildren();cuts.filter(c=>filter==="todos"||c[1]===filter).forEach(c=>{const card=document.createElement("article");card.className="cut-card";const img=document.createElement("img");img.loading="lazy";img.alt="Foto de referência: "+c[0];img.src=`https://images.unsplash.com/${c[3]}?auto=format&fit=crop&w=700&q=80`;img.onerror=()=>{img.src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=700&q=80"};const info=document.createElement("div");info.className="cut-info";const tag=document.createElement("small");tag.textContent="NOIR BARBER / CORTE";const title=document.createElement("h3");title.textContent=c[0];const desc=document.createElement("p");desc.textContent=c[2];const price=document.createElement("strong");price.className="cut-price";price.textContent=c[4];info.append(tag,title,desc,price);card.append(img,info);grid.append(card)})}
renderCuts();
document.querySelectorAll(".filters button").forEach(button=>button.addEventListener("click",()=>{document.querySelectorAll(".filters button").forEach(b=>b.classList.remove("active"));button.classList.add("active");renderCuts(button.dataset.filter)}));
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰"});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰"}));

const date=document.getElementById("bookingDate"), service=document.getElementById("bookingService"),
 barber=document.getElementById("bookingBarber"), time=document.getElementById("bookingTime"),
 info=document.getElementById("serviceInfo"), form=document.getElementById("bookingForm"),
 feedback=document.getElementById("bookingFeedback");
const localToday=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};
date.min=localToday();
let services=[];
const serviceImageFallbacks={
 "Corte masculino":"https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85",
 "Degradê":"https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85",
 "Corte na tesoura":"https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85",
 "Barba":"https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=85",
 "Corte + Barba":"https://images.unsplash.com/photo-1503327431567-3ab5e6e79140?auto=format&fit=crop&w=900&q=85",
 "Sobrancelha":"https://images.unsplash.com/photo-1593702295094-aea8c6c7b6f?auto=format&fit=crop&w=900&q=85",
 "Pigmentação":"https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85",
 "Luzes":"https://images.unsplash.com/photo-1503327431567-3ab5e6e79140?auto=format&fit=crop&w=900&q=85",
 "Platinado":"https://images.unsplash.com/photo-1620331311520-246422fd82f9?auto=format&fit=crop&w=900&q=85",
 "Pintura":"https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=85",
 "Hidratação":"https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=85",
 "Progressiva":"https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85"
};
function renderServiceCards(){
 const container=document.getElementById("serviceCards");if(!container)return;container.replaceChildren();
 services.forEach((item,index)=>{
  const card=document.createElement("article");card.className="service-card";
  const img=document.createElement("img");img.loading="lazy";img.alt="Foto ilustrativa de "+item.nome;img.src=item.imagem||serviceImageFallbacks[item.nome]||serviceImageFallbacks["Corte masculino"];img.onerror=()=>{img.onerror=null;img.src=serviceImageFallbacks["Corte masculino"]};
  const content=document.createElement("div");content.className="service-card-content";
  const label=document.createElement("small");label.textContent="NOIR BARBER / SERVIÇO";
  const title=document.createElement("h3");title.textContent=item.nome;
  const desc=document.createElement("p");desc.textContent=item.descricao||"Atendimento profissional com cuidado em cada detalhe.";
  const bottom=document.createElement("div");bottom.className="service-card-bottom";
  const price=document.createElement("strong");price.textContent=item.preco==null?"Preço a definir":"R$ "+Number(item.preco).toFixed(2).replace(".",",");
  const link=document.createElement("a");link.href="#agendar";link.textContent="AGENDAR ↗";link.addEventListener("click",()=>{service.value=String(item.servico_id);service.dispatchEvent(new Event("change"))});
  bottom.append(price,link);content.append(label,title,desc,bottom);card.append(img,content);container.append(card);
 });
}
async function loadServices(){
 const r=await fetch("/api/servicos");services=await r.json();
 service.innerHTML='<option value="">Selecione um serviço</option>'+services.map(s=>`<option value="${s.servico_id}">${s.nome}</option>`).join("");
 renderServiceCards();
}
async function loadBarbers(){
 const sid=service.value,container=document.getElementById("barberCards");
 barber.innerHTML='<option value="qualquer">Qualquer barbeiro disponível</option>';
 if(!sid){if(container)container.replaceChildren();return;}
 const r=await fetch("/api/barbeiros?servico_id="+encodeURIComponent(sid)),bs=await r.json();
 barber.innerHTML='<option value="qualquer">Qualquer barbeiro disponível</option>'+bs.map(b=>`<option value="${b.barbeiro_id}">${b.nome} — ${(b.especialidades||[]).join(", ")||b.especialidade||"Profissional"}</option>`).join("");
 if(container){container.replaceChildren();bs.forEach(b=>{const card=document.createElement("button");card.type="button";card.className="booking-barber-card";card.dataset.id=b.barbeiro_id;const img=document.createElement("img");img.src=b.foto||"https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=180&q=80";img.alt="Foto de "+b.nome;const name=document.createElement("b");name.textContent=b.nome;const specialty=document.createElement("small");specialty.textContent=(b.especialidades||[]).join(" · ")||b.especialidade||"Profissional";card.append(img,name,specialty);card.onclick=()=>{barber.value=String(b.barbeiro_id);container.querySelectorAll(".booking-barber-card").forEach(x=>x.classList.toggle("selected",x===card));loadTimes()};container.append(card)});}
}
async function loadTimes(){
 time.innerHTML='<option value="">Carregando horários...</option>';
 if(!date.value||!service.value){time.innerHTML='<option value="">Escolha serviço e data</option>';return}
 const q=new URLSearchParams({data:date.value,servico_id:service.value,barbeiro_id:barber.value});
 try{
  const r=await fetch("/api/disponibilidade?"+q),data=await r.json();
  if(!r.ok)throw new Error(data.erro||"Falha ao consultar horários");
  info.textContent=`Duração: ${data.duracao_minutos||0} minutos · Valor: ${data.preco==null?"A definir":"R$ "+Number(data.preco).toFixed(2).replace(".",",")}`;
  if(data.fechado){time.innerHTML='<option value="">Fechado nesta data</option>';feedback.textContent=data.mensagem;return}
  time.innerHTML='<option value="">Selecione um horário</option>'+data.horarios.map(h=>`<option value="${h.hora}" data-barber="${h.barbeiro_id}">${h.hora} – ${h.hora_fim} · ${h.barbeiro}</option>`).join("");
  if(!data.horarios.length)time.innerHTML='<option value="">Não há horários disponíveis</option>';
 }catch(e){time.innerHTML='<option value="">Erro ao carregar horários</option>';feedback.textContent=e.message}
}
service.addEventListener("change",async()=>{await loadBarbers();await loadTimes()});
barber.addEventListener("change",()=>{document.querySelectorAll(".booking-barber-card").forEach(x=>x.classList.toggle("selected",x.dataset.id===barber.value));loadTimes()});date.addEventListener("change",loadTimes);
form.addEventListener("submit",async e=>{
 e.preventDefault();const btn=form.querySelector('button[type="submit"]'),payload=Object.fromEntries(new FormData(form));
 const selected=time.selectedOptions[0];if(selected?.dataset.barber)payload.barbeiro_id=selected.dataset.barber;
 feedback.textContent="Confirmando seu agendamento...";feedback.classList.remove("success","error");btn.disabled=true;
 try{
  const r=await fetch("/api/agendamentos",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
  const result=await r.json();if(!r.ok)throw new Error(result.erro||"Não foi possível confirmar.");
  const a=result.agendamento;
  feedback.textContent=`Agendamento confirmado! ${a.nome} · ${a.servico} · ${a.barbeiro} · ${new Date(a.data+"T12:00:00").toLocaleDateString("pt-BR")} · ${a.hora} às ${a.hora_fim} · R$ ${Number(a.valor).toFixed(2).replace(".",",")}`;
  feedback.classList.add("success");form.reset();date.min=localToday();await loadBarbers();time.innerHTML='<option value="">Escolha serviço e data</option>';
 }catch(err){feedback.textContent=err.message;feedback.classList.add("error");await loadTimes()}
 finally{btn.disabled=false}
});
loadServices().catch(()=>{service.innerHTML='<option value="">Erro ao carregar serviços</option>'});
