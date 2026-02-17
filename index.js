const edad = 17  ;
const tieneEntrada= true;
const esVip= true;

if(edad >= 18 && (tieneEntrada || esVip)){
    console.log(`Bienvenido a la fiesta.`);
}else if(edad < 18){
    console.log(`Lo siento, eres muy joven.`);
}else{
    console.log(`Necesitas una entrada o ser VIP para entrar.`);
}