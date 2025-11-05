console.log('Задача №1')
const now = new Date();
const hrs = now.getHours();
const mins = now.getMinutes();
console.log(`С начала сегодняшнего дня прошло: ${hrs*60 + mins} минут`);
console.log('Задача №2')
const dateBirthOne = '12.08.2008';
const dateBirthTwo = '17.04.1998';
const [dayOne, monthOne, yearOne] = dateBirthOne.split('.').map(Number);
const [dayTwo, monthTwo, yearTwo] = dateBirthTwo.split('.').map(Number);
const inputDateOne = new Date(`${yearOne}-${monthOne - 1}-${dayOne}`);
const inputDateTwo = new Date(`${yearTwo}-${monthTwo - 1}-${dayTwo}`);
if(inputDateOne < inputDateTwo) {
    console.log('Первый человек старше второго');
} else if (inputDateOne > inputDateTwo) {
    console.log('Второй человек старше первого');
} else {
    console.log('Пользователи одного возраста');
}