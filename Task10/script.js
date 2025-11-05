const regDate = /^(0[1-9]|[12][0-9]|3[01])[\.\/](0[1-9]|1[0-2])[\.\/]\d{4}$/;
const regEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const regPhone = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,4}[-\s\.]?[0-9]{1,9}$/;

const input = prompt('Введите Дату или Почту или Телефон:')?.trim();

if (!input) {
    console.log('Вы не ввели данные');
} else if (regDate.test(input)) {
    console.log('Вы ввели дату');
} else if (regEmail.test(input)) {
    console.log('Вы ввели почту');
} else if (regPhone.test(input)) {
    console.log('Вы ввели телефон');
} else {
    console.log('Вы ввели некорректные данные');
}