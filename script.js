const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

const update = () => {

const target = +counter.dataset.target;
const count = +counter.innerText;

const increment = target / 100;

if(count < target){

counter.innerText = Math.ceil(count + increment);

setTimeout(update,20);

}else{

counter.innerText = target;

}

}

update();

});



const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("active");

}

});

});

document.querySelectorAll(".reveal").forEach(el=>{

observer.observe(el);

});



const ctx = document.getElementById('drugChart');

new Chart(ctx, {

type:'bar',

data:{

labels:[
'Cannabis',
'Opioides',
'Anfetaminas',
'Cocaína',
'Éxtasis'
],

datasets:[{

label:'Millones de consumidores',

data:[244,61,31,25,21],

borderWidth:1

}]

},

options:{

responsive:true,

plugins:{
legend:{
labels:{
color:'white'
}
}
},

scales:{

y:{
ticks:{
color:'white'
}
},

x:{
ticks:{
color:'white'
}
}

}

}

});