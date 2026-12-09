// Personalize os campos em CONFIG antes de compartilhar o jogo.
const CONFIG = {
  herName: "Ana",
  yourName: "João",
  questions: [
    { prompt: "Onde foi nosso primeiro encontro?", choices: ["Num café aconchegante", "Numa pizzaria", "Num parque", "Num cinema"], correct: 1, memory: "Foi ali, entre uma fatia e outra, que começou uma das minhas histórias favoritas: a nossa." },
    { prompt: "Qual foi a nossa primeira viagem juntos?", choices: ["Uma escapada para a praia", "Um passeio para a serra", "Caldas Novas", "Uma viagem surpresa"], correct: 2, memory: "Em Caldas Novas, a melhor parte foi poder ficar juntinhos. Eu guardo esse carinho comigo até hoje." },
    { prompt: "Qual foi o dia mais feliz da minha vida?", choices: ["No nosso primeiro encontro na pizzaria", "Na nossa primeira viagem a Caldas Novas", "No dia do Sim para o pedido de namoro", "Em qualquer dia ao seu lado"], correct: 2, memory: "Foi quando a nossa história ganhou um novo capítulo — e eu fiquei muito feliz por poder chamar você de minha namorada." }
  ],
  letter: [
    "Ana, meu amor,",
    "desde a nossa primeira pizza, passando pela viagem a Caldas Novas e por aquele pedido de namoro, cada capítulo ao seu lado virou uma lembrança que eu levo no coração.",
    "Obrigado por cada momento e por todo carinho. Quero continuar descobrindo lugares, dividindo planos e ficando juntinho de você, hoje e em todas as aventuras que ainda vêm pela frente.",
    "Com todo o meu amor, João. Eu te amo! ♥"
  ]
};

const content = document.querySelector('#content');
const stageLabel = document.querySelector('#stage-label');
const caption = document.querySelector('#scene-caption');
let step = -1;
let score = 0;

function renderIntro(){
  stageLabel.textContent='PRÓLOGO'; caption.innerHTML='um universo inteiro…<br/>e eu encontrei você.';
  content.innerHTML=`<div class="eyebrow">✦ uma aventura em pixel art ✦</div><h1 class="title">Oi, ${CONFIG.herName}.</h1><p class="copy">O João preparou uma pequena viagem pela história de vocês. Tem a primeira pizza, Caldas Novas e uma surpresa guardada no final. Pronta para jogar?</p><div class="pixel-rule"></div><button class="button romantic" id="start">Começar nossa aventura&nbsp; →</button><p class="answer-note">♡ feito especialmente para você ♡</p>`;
  document.querySelector('#start').onclick=()=>{step=0;renderQuestion()};
}
function renderQuestion(){
  if(step>=CONFIG.questions.length){renderFinal();return}
  const q=CONFIG.questions[step], n=step+1;
  stageLabel.textContent=`FASE ${String(n).padStart(2,'0')}`;
  caption.innerHTML=['onde tudo começou','nossa primeira viagem','um capítulo especial'][step]||'mais uma memória';
  content.innerHTML=`<div class="eyebrow">✦ fase ${n} de ${CONFIG.questions.length} ✦</div><div class="progress"><span style="width:${(n/CONFIG.questions.length)*100}%"></span></div><h1 class="title">${q.prompt}</h1><p class="copy">Escolha a resposta que mais combina com a gente.</p><div class="options">${q.choices.map((c,i)=>`<button class="button secondary choice" data-index="${i}">${c}</button>`).join('')}</div><p class="answer-note" id="note"></p>`;
  content.querySelectorAll('.choice').forEach(b=>b.onclick=()=>answer(Number(b.dataset.index)));
}
function answer(index){
  const q=CONFIG.questions[step]; if(index===q.correct)score++;
  content.innerHTML=`<div class="eyebrow">✦ memória desbloqueada ✦</div><h1 class="title">${index===q.correct?'Você acertou!':'Nossa resposta favorita'}</h1><p class="copy">${q.memory}</p><div class="pixel-rule"></div><button class="button romantic" id="next">${step+1===CONFIG.questions.length?'Ver a surpresa':'Continuar →'}</button>`;
  document.querySelector('#next').onclick=()=>{step++;renderQuestion()};
}
function renderFinal(){
 stageLabel.textContent='FINAL SECRETO';caption.innerHTML='e a aventura<br/>continua…';
 content.innerHTML=`<div class="eyebrow">✦ final secreto desbloqueado ✦</div><h1 class="title">Uma última coisa…</h1><p class="copy">Você chegou ao fim da fase, mas a nossa história está só começando.</p><button class="button romantic" id="open">Abrir minha surpresa&nbsp; ♥</button><div id="letter-slot"></div><p class="answer-note">${score} de ${CONFIG.questions.length} memórias no coração ♡</p>`;
 document.querySelector('#open').onclick=()=>{document.querySelector('#letter-slot').innerHTML=`<div class="final-letter">${CONFIG.letter.map((p,i)=>`<p>${i===0?`<strong>${p}</strong>`:p}</p>`).join('')}</div>`;document.querySelector('#open').remove();confetti()};
}
function confetti(){const box=document.querySelector('#confetti');for(let i=0;i<42;i++){const el=document.createElement('span');el.className='confetti';el.textContent=['♥','✦','✿','♡'][i%4];el.style.left=Math.random()*100+'%';el.style.animationDelay=Math.random()*1.2+'s';el.style.color=['#f38eac','#ffe39b','#c1a5e8','#a5d9b1'][i%4];box.appendChild(el);setTimeout(()=>el.remove(),5000)}}
renderIntro();
