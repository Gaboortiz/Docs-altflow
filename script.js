// CONTEÚDO DAS DOCUMENTAÇÕES

const docs = {

introducao: `
<h2>Introdução</h2>

<p>O Altflow é um sistema utilizado para gerenciamento de fluxos e serviços.</p>

<p>Ele permite organizar processos, usuários e atendimentos dentro de uma estrutura automatizada.</p>
`,

instalacao: `
<h2>Instalação</h2>

<p>Passos para iniciar o sistema:</p>

<ol>

<li>Configurar o ambiente</li>

<li>Criar usuários iniciais</li>

<li>Vincular serviços</li>

</ol>
`,

usuarios: `
<h2>Usuários</h2>

<p>Nesta seção é possível gerenciar os usuários do sistema.</p>

<p>Você pode cadastrar, editar e remover usuários conforme as permissões.</p>
`,

servicos: `
<h2>Serviços</h2>

<p>Os serviços representam as funcionalidades que podem ser utilizadas dentro do Altflow.</p>

<p>Eles podem ser vinculados a setores ou usuários.</p>
`,

fluxos: `
<h2>Fluxos</h2>

<p>Os fluxos determinam como os processos funcionam dentro do sistema.</p>

<p>Eles organizam a sequência de atividades realizadas no atendimento.</p>
`,

api: `
<h2>API</h2>

<p>A API permite integração do Altflow com outros sistemas.</p>

<p>Ela possibilita automações e comunicação entre plataformas.</p>
`

};


// ABRIR DOCUMENTAÇÃO

function openDoc(page){

const hero = document.querySelector(".hero");
const docsSection = document.querySelector(".docs");

hero.style.display = "none";
docsSection.style.display = "none";

let container = document.createElement("div");

container.className = "doc-page";

container.innerHTML = docs[page] + `<br><button onclick="goHome()">← Voltar</button>`;

document.body.appendChild(container);

}


// VOLTAR PARA HOME

function goHome(){

const page = document.querySelector(".doc-page");

if(page){

page.remove();

}

document.querySelector(".hero").style.display="block";
document.querySelector(".docs").style.display="grid";

}


// CLIQUE NOS CARDS

const cards = document.querySelectorAll(".doc-card");

cards.forEach(card=>{

card.addEventListener("click",()=>{

let page = card.getAttribute("data-doc");

openDoc(page);

});

});


// PESQUISA

const search = document.getElementById("search");

search.addEventListener("keyup",()=>{

let value = search.value.toLowerCase();

cards.forEach(card=>{

let text = card.innerText.toLowerCase();

if(text.includes(value)){

card.style.display="block";

}else{

card.style.display="none";

}

});

});