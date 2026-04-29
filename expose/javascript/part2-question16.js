const obj = {
    red: 'yes',
    number: 6,
    sky: 'blue',
    result: 42,
    rocket: 'ship',
    value: 7,
    random: 'word',
    count: 3
};
 
for (let key in obj) {
    if (key.startsWith('r') || (typeof obj[key] === 'number' && obj[key] % 2 !== 0)) {
        console.log(obj[key]);
    }
}
 