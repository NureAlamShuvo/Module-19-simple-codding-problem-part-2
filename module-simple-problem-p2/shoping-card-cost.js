const myProduct = [
    {Name : "Star", Price : 10, quantity : 2},
    {Name : "Royal", Price : 7, quantity : 1},
    {Name : "Derby", Price : 8, quantity : 5},
];

function sigaretCost (sigarets) {
    let myCost = 0;
    for (const sigaret of sigarets) {
        const totalPrice = sigaret.Price * sigaret.quantity;
        myCost += totalPrice;
    }
    return myCost;
}
const allSigaret = sigaretCost(myProduct);
console.log(allSigaret);