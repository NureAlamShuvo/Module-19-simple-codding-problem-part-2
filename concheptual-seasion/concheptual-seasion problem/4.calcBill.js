function calcBill(prices, items){
    
    let itemCount = {};

    for(let item of items){
        if(itemCount.hasOwnProperty(item)){
            itemCount[item]++;
        }
        else{
            itemCount[item] = 1;
        }
    }

    let total = 0;
    for(let price in itemCount){
        let itemsPrice = prices[price];
        let quantity = itemCount[price];
        total += itemsPrice * quantity;
    }
    
    return {
        total,
        itemCount,
    }
}

const allShoping = calcBill({ rice: 70, oil: 180, egg: 12, sugar: 90 }, ["egg", "egg", "rice", "oil", "egg", "sugar"]);
console.log(allShoping);