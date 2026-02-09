// access a object element  using fuction in loop
const mobiles = [
    {Name : "Samsung", Price : 20000, color : "Black"},
    {Name : "Redmi", Price : 10000, color : "Black"},
    {Name : "Realme", Price : 14000, color : "Black"},
    {Name : "Iphone", Price : 200000, color : "Black"}
]

function getHigherPricePhone (phones) {
    let maxPrice = phones[0];
    for (let phone of phones){
        if (phone.Price > maxPrice.Price) {
            maxPrice = phone;
        }
    }
    return maxPrice;
}
const phonesInto = getHigherPricePhone(mobiles);
console.log(phonesInto);