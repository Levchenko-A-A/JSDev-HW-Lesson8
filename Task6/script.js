console.log('Задача №1');
function showMessage(message) {
    console.log(message);
}
function diff(callback) {
    const firstNum = +prompt('Введите первое число:');
    const secondNum = +prompt('Введите второе число:');
    const result = Math.abs(firstNum - secondNum);
    callback(`Разница между набольшим и наимньшим, ${result}`);
}
diff(showMessage);


console.log('Задача №2');
function isWord(callback) {
    let result = '';
    const strInput = prompt('Вветиде строку');
    if (strInput.indexOf(' ') || strInput.indexOf(',') != -1)
        callback('False');
    else
        callback('True');
}
isWord(showMessage);

console.log('Задача №3');
function pow(a, x) {
    if (x === 0) return 1;
    if (a === 0 && x < 0) return Infinity;

    let result = 1;
    const absX = Math.abs(x);

    for (let i = 0; i < absX; i++) {
        result *= a;
    }

    return x < 0 ? 1 / result : result;
}
console.log(pow(2,2));
