const data = {
    name: "Usopp",
    description: "Salvo a dressrosa y vencio a diosito en skypea y tiene una novia asi bien guapa por que es un todas mias llegan solas experto en decir cosas que son 100% reales no fakes y programador de fiestas bien insanotas",
    email: "No habia Pc gamers en one piece",
    tel: "6950110110"
}
 
function loadUserProfile(data){
    document.getElementById("userName").textContent = data.name;
    document.getElementById("userDescription").textContent = data.description;
    document.getElementById("userEmail").textContent = data.email;
    document.getElementById("userTel").textContent = data.tel;
}
 
document.addEventListener("DOMContentLoaded", function(){
    loadUserProfile(data);
});
 