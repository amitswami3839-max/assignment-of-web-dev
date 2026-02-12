const eventFrom=document.getElementById('eventForm');
const eventTitel=document.getElementById('eventTitel');
const eventDate=document.getElementById('eventDate');
const eventCategory=document.getElementById('eventCategory');
const eventDesccription=document.getElementById('eventDesccription');
const eventAllBtn=document.getElementById('eventAllBtn');
const eventContainer=document.getElementById('eventContainer');
const eventContent=document.getElementById('eventContent');

const sampleEvents=[
    {
        titel:"web dev",
        date:"4-5-2026",
        caterory:"workshop",
        description:"usd ius sijjnsf j snene s"
    },
    {
    title:"Web dev2",
    date:"4-6-2026",
    category:"conference",
    description:"bds iudsfnjn s sijjnsf j snen s"
}
]

function createEventCard(eventData){
   const card=document.createElement("div");

   card.innerHTML=`
   <button class="delete-btn">X</button>
   <h3>${eventData.title}</h3>
   <div>${eventData.date}</div>
   <span>${eventData.category}</span>
   <p>${eventData.description}</p>
   `

   return card;
}

function addevent(eventData){
    const emptystate=document.querySelector(".empty-state");
    emptystate.remove();


    eventContainer.appendChild(createEventCard(eventData));
}

eventForm.addEventListener("submit",(event)=>{
    event.preventDefault();

    const eventData={
        title:eventTitle.value,
        date:eventDate.value,
        description:event.Description.value
    }

    addevent(eventData);
    
})

