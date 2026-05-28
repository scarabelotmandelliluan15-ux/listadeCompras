const itemsEl = document.getElementById('items');
const addBtn = document.getElementById('add-btn');
const newItemInput = document.getElementById('new-item');
const clearBtn = document.getElementById('clear-btn');
const confettiRoot = document.getElementById('confetti-root');

const STORAGE_KEY = 'lista-copa-br';

const defaults = [
	'Passaporte',
	'Ingressos/QR code',
	'Passagens aéreas',
	'Seguro viagem',
	'Adaptador de tomada (EUA)',
	'Camisa do Brasil (amarela)',
	'Bandeira do Brasil',
	'Pintura facial e tinta para rosto',
	'Protetor solar',
	'Óculos de sol',
	'Powerbank',
	'Carregadores (celular, fone)',
	'Medicamentos pessoais',
	'Cartões e dólar em espécie',
	'Máscaras e álcool gel',
	'Roupas confortáveis e tênis',
	'Snacks para o estádio'
];

function load(){
	const raw = localStorage.getItem(STORAGE_KEY);
	if(!raw) return defaults.map(t => ({text:t,done:false}));
	try{ return JSON.parse(raw);}catch(e){return defaults.map(t=>({text:t,done:false}))}
}

function save(list){ localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); }

let list = load();

function render(){
	itemsEl.innerHTML='';
	list.forEach((it, idx)=>{
		const li = document.createElement('li'); li.className='item';
		const check = document.createElement('div'); check.className='check';
		if(it.done) check.classList.add('checked');
		check.innerHTML = it.done ? '✓' : '';
		check.addEventListener('click', ()=> toggle(idx, check));

		const label = document.createElement('div'); label.className='label';
		label.textContent = it.text;

		const controls = document.createElement('div'); controls.className='controls';
		const remove = document.createElement('button'); remove.className='remove'; remove.textContent='✕';
		remove.addEventListener('click', ()=> { list.splice(idx,1); save(list); render(); });

		controls.appendChild(remove);
		li.appendChild(check);
		li.appendChild(label);
		li.appendChild(controls);
		itemsEl.appendChild(li);
	})
}

function toggle(idx, checkEl){
	list[idx].done = !list[idx].done;
	save(list);
	if(list[idx].done) playConfetti(checkEl);
	render();
}

function playConfetti(sourceEl){
	const colors = ['#009b3a','#ffdf00','#002776','#ffffff'];
	for(let i=0;i<24;i++){
		const c = document.createElement('div'); c.className='confetti';
		const size = 6 + Math.random()*12; c.style.width = size+'px'; c.style.height=(size*1.2)+'px';
		c.style.left = (sourceEl.getBoundingClientRect().left + (Math.random()*40-20)) + 'px';
		c.style.top = (sourceEl.getBoundingClientRect().top + (Math.random()*20-10)) + 'px';
		c.style.background = colors[Math.floor(Math.random()*colors.length)];
		c.style.animationDuration = (1200 + Math.random()*1200)+'ms';
		confettiRoot.appendChild(c);
		setTimeout(()=> c.remove(), 2200);
	}
}

addBtn.addEventListener('click', ()=>{
	const v = newItemInput.value.trim();
	if(!v) return; list.unshift({text:v,done:false}); save(list); newItemInput.value=''; render();
});

newItemInput.addEventListener('keydown', e=>{ if(e.key==='Enter') addBtn.click(); });

clearBtn.addEventListener('click', ()=>{
	list = list.filter(it=>!it.done); save(list); render();
});

render();

