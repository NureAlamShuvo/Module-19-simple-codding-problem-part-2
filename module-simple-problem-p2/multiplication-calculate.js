// My shoping cost calculation
// shirt price --> 500, pant price--> 300, shoe price--> 900
function calculateMyShoping (shirtQuantity, pantQuantity, shoeQuantity){
    const perShirtPrice = 500;
    const perPantPrice = 500;
    const perShoePrice = 900;

    const totalShirtCost = perShirtPrice * shirtQuantity;
    const totalPantCost = perPantPrice * pantQuantity;
    const totalShoeCost = perShoePrice * shoeQuantity;

    const totalShopingCost = totalShirtCost + totalPantCost + totalShoeCost;

    return totalShopingCost;
}
const price = calculateMyShoping(2, 1, 1);
console.log(price);
