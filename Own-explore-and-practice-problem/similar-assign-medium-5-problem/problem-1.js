function calculateBill(foodPrice, serviceCharge, vat){

    if(typeof foodPrice !== "number" ||
        typeof serviceCharge !== "number" ||
        typeof vat !== "number"){
            return "Invalid";
    }
    if(serviceCharge < 0 || vat < 0){
        return "Invalid";
    }
    
    const totalBill = foodPrice + (foodPrice * serviceCharge / 100) + (foodPrice * vat / 100);
    return totalBill.toFixed(2);
}

const calculateAllBill = calculateBill(1000, 10, -5);
console.log(calculateAllBill);
