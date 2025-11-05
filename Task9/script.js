console.log('Задача №1')
const sideOne = 4;
const sideTwo = 3;
const sideThird = 6;
let result = false;
if (sideOne > 0 || sideTwo > 0 || sideThird > 0) {
    const sides = [sideOne, sideTwo, sideThird].sort((x, y) => x - y);
    const [side1, side2, hypotenuse] = sides;
    result = Math.abs(side1 * side1 + side2 * side2 - hypotenuse * hypotenuse) < Number.EPSILON;
}
if(result) {
    console.log('Треугольник прямоугольный');
} else {
        console.log('Треугольник непрямоугольный');

}
console.log('Задача №2')
const radius = parseFloat(prompt("Введите радиус круга R:"));
if (isNaN(radius) || radius <= 0) {
    console.log("Ошибка: пожалуйста, введите положительное число!");
} else {
    const circle = 2 * Math.PI * radius;
    const area = Math.PI * radius * radius;
    console.log(`Длина окружности: ${circle.toFixed(2)}`);
    console.log(`Площадь круга: ${area.toFixed(2)}`);
}

