function searchByPrefix(phonebook, prefix){
    let result = [];
    let names = Object.keys(phonebook);
    for(let name of names){
        console.log(name);
        if(name.startsWith(prefix)){
            result.push(name);
        }
    }
    return result;
}
const phonebook = { rahim: "0181", karim: "0172", rafi: "0193" };
console.log(searchByPrefix(phonebook, "ra"));