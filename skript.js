// номер 1
function sumPositiveAndNegative(arr) {
    let sumPositive = 0;
    let sumNegative = 0;
    
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 0) {
            sumPositive += arr[i];
        } else if (arr[i] < 0) {
            sumNegative += arr[i];
        }

    }
    
    return {
        positive: sumPositive,
        negative: sumNegative
    };
}

const numbers = [5, -3, 2, -8, 10, -1, 0, 7, -4];
const result = sumPositiveAndNegative(numbers);

console.log(`Массив: [${numbers}]`);
console.log(`Сумма положительных элементов: ${result.positive}`);
console.log(`Сумма отрицательных элементов: ${result.negative}`);

// номер 2
function sumFirstSixElements(arr) {
    let sum = 0;
    
    const count = Math.min(arr.length, 6);
    
    for (let i = 0; i < count; i++) {
        sum += arr[i];
    }
    
    return sum;
}

const number = [10, 20, 30, 40, 50, 60, 70, 80];
const results = sumFirstSixElements(numbers);

console.log(`Массив: [${number}]`);
console.log(`Сумма первых 6 элементов: ${results}`);

// номер 3
function findStudentWithHeight172() {
    const heights = [169, 174, 170, 160, 181, 172, 170, 175, 182, 157, 175, 168];
    
    console.log("Рост студентов группы БТС-1:");
    for (let i = 0; i < heights.length; i++) {
        console.log(`Студент №${i + 1}: ${heights[i]} см`);
    }
    
    console.log("\n--- ПОИСК СТУДЕНТА С РОСТОМ 172 СМ ---");
    
    let found = false;
    let studentNumber = 0;
    
    for (let i = 0; i < heights.length; i++) {
        if (heights[i] === 172) {
            found = true;
            studentNumber = i + 1; 
            break; 
        }
    }
    
    if (found) {
        console.log(` Найден студент с ростом 172 см!`);
        console.log(`Номер по списку: ${studentNumber}`);
    } else {
        console.log(`❌ В группе нет студентов с ростом 172 см`);
    }
}

findStudentWithHeight172();

//номер 4
function generateRandomArray(n) {
    const arr = [];
    
    for (let i = 0; i < n; i++) {
        arr.push(Math.floor(Math.random() * 101)); 
    }
    
    return arr;
}

const n = 10;
const randomArray = generateRandomArray(n);

console.log(`Сгенерированный массив из ${n} чисел:`);
console.log(randomArray);
console.log(`Элементы: ${randomArray.join(', ')}`);

// номер 5
function findMaxElement() {
    const arr = [45, 78, 23, 91, 34, 62, 87, 19, 53, 76];
    const n = arr.length;
    
    console.log("ЗАДАЧА 5: ПОИСК МАКСИМАЛЬНОГО ЭЛЕМЕНТА");
    console.log("=======================================");
    console.log(`Исходный массив: [${arr.join(', ')}]`);
    console.log(`Размер массива: n = ${n}\n`);
    
    let max = arr[0];
    let maxIndex = 0;
    console.log(`ШАГ 1: Принимаем arr[0] = ${max} за максимальный элемент`);
    
    console.log("\n--- ПРОХОД ПО МАССИВУ ---");
    
    for (let i = 1; i < n; i++) {
        console.log(`\nШаг ${i}: Сравниваем arr[${i}] = ${arr[i]} с текущим максимумом (${max})`);
        
        if (arr[i] > max) {
            max = arr[i];
            maxIndex = i;
            console.log(`  ✓ Найден новый максимум: ${max} на позиции ${i}`);
        } else {
            console.log(`  ✗ ${arr[i]} ≤ ${max} - максимум не меняется`);
        }
    }
    
    console.log("\n--- РЕЗУЛЬТАТ ---");
    console.log(`Максимальный элемент: ${max}`);
    console.log(`Номер по порядку (индексация с 1): ${maxIndex + 1}`);
    console.log(`Индекс в массиве: ${maxIndex}`);
}

findMaxElement();
// номер 6
function createStar(n) {
    if (n % 2 === 0) {
        console.error("Ошибка: n должно быть нечетным числом!");
        return null;
    }
    
    const matrix = [];
    for (let i = 0; i < n; i++) {
        const row = [];
        for (let j = 0; j < n; j++) {
            row.push(".");
        }
        matrix.push(row);
    }
    
    const center = Math.floor(n / 2);
    
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
    
            if (i === center) {
                matrix[i][j] = "*";
            }
            // Средний столбец
            else if (j === center) {
                matrix[i][j] = "*";
            }
            // Главная диагональ (i === j)
            else if (i === j) {
                matrix[i][j] = "*";
            }
            // Побочная диагональ (i + j === n - 1)
            else if (i + j === n - 1) {
                matrix[i][j] = "*";
            }
        }
    }
    
    return matrix;
}


function printMatrix(matrix) {
    if (!matrix) return;
    
    const n = matrix.length;
    console.log(`Звездочка ${n}×${n}:`);
    console.log("-".repeat(n * 2 + 1));
    
    for (let i = 0; i < n; i++) {
        let rowString = "";
        for (let j = 0; j < n; j++) {
            rowString += matrix[i][j] + " ";
        }
        console.log(rowString.trim());
    }
    console.log("-".repeat(n * 2 + 1));
}


function solveTask5() {
    console.log("ЗАДАЧА 5: СОЗДАНИЕ ИЗОБРАЖЕНИЯ ЗВЕЗДОЧКИ В МАССИВЕ");
    console.log("================================================");
    

    const n = 7; 
    
    console.log(`n = ${n} (нечетное)\n`);
    
    const starMatrix = createStar(n);
    printMatrix(starMatrix);
    

    console.log("\nПРОЦЕСС СОЗДАНИЯ:");
    console.log("1. Создан массив n×n из символов '.'");
    console.log("2. Заполнены '*' элементы:");
    console.log("   • Средняя строка (строка", Math.floor(n / 2) + 1 + ")");
    console.log("   • Средний столбец (столбец", Math.floor(n / 2) + 1 + ")");
    console.log("   • Главная диагональ (от верхнего левого до нижнего правого угла)");
    console.log("   • Побочная диагональ (от верхнего правого до нижнего левого угла)");
}

solveTask5();

//номер 7
const fs = require('fs');
const path = require('path');

/**
 * Генерирует массив из n четных чисел в диапазоне [20, 70]
 */
function generateEvenNumbersArray(n) {
    const arr = [];
    
    for (let i = 0; i < n; i++) {
        // Генерируем случайное четное число в диапазоне [20, 70]
        // Способ 1: генерируем число от 20 до 70 и делаем его четным
        let num;
        do {
            num = Math.floor(Math.random() * 51) + 20; // 20-70
        } while (num % 2 !== 0);
        
        arr.push(num);
        
        // Альтернативный способ (более эффективный):
        // Генерируем число от 10 до 35 и умножаем на 2 -> получаем четные от 20 до 70
        // arr.push((Math.floor(Math.random() * 26) + 10) * 2);
    }
    
    return arr;
}

/**
 * Записывает массив в текстовый файл
 */
function writeArrayToFile(filename, arr) {
    const content = arr.join('\n');
    fs.writeFileSync(filename, content, 'utf8');
    console.log(`✅ Массив записан в файл: ${filename}`);
}

/**
 * Выводит k-й элемент массива (индексация с 0 или с 1?)
 */
function printKthElement(arr, k, zeroBased = true) {
    const index = zeroBased ? k : k - 1;
    
    if (index >= 0 && index < arr.length) {
        console.log(`\n📌 ${zeroBased ? 'Индекс' : 'Номер'} ${k}: ${arr[index]}`);
        return arr[index];
    } else {
        console.log(`\n❌ Ошибка: элемент с ${zeroBased ? 'индексом' : 'номером'} ${k} не существует`);
        console.log(`   Допустимые значения: ${zeroBased ? '0-' + (arr.length-1) : '1-' + arr.length}`);
        return null;
    }
}

/**
 * Основная функция программы
 */
function main() {
    console.log("==========================================");
    console.log("ПРОГРАММА: ГЕНЕРАЦИЯ ЧЕТНЫХ ЧИСЕЛ [20,70]");
    console.log("==========================================\n");
    

    const n = 15; 
    const filename = 'even_numbers.txt';
    const k = 5;  
    
    console.log(`📊 Параметры:`);
    console.log(`   • Количество элементов: n = ${n}`);
    console.log(`   • Диапазон: [20, 70] (только четные)`);
    console.log(`   • Файл: ${filename}`);
    console.log(`   • Вывод: ${k}-й элемент (индексация с 0)\n`);
    
    
    console.log("🔄 Генерация массива...");
    const evenNumbers = generateEvenNumbersArray(n);
    
    console.log("\n📋 Сгенерированный массив:");
    console.log(`   [${evenNumbers.join(', ')}]`);
    
   
    console.log("\n   Подробно:");
    evenNumbers.forEach((num, idx) => {
        console.log(`   arr[${idx}] = ${num}`);
    });
    
    // Шаг 2: Записываем в файл
    console.log("\n💾 Запись в файл...");
    writeArrayToFile(filename, evenNumbers);
    
    console.log("\n🔍 Поиск элемента...");
    printKthElement(evenNumbers, k);
    
    console.log("\n📈 Статистика:");
    const min = Math.min(...evenNumbers);
    const max = Math.max(...evenNumbers);
    const sum = evenNumbers.reduce((a, b) => a + b, 0);
    const avg = (sum / n).toFixed(2);
    
    console.log(`   • Минимальное: ${min}`);
    console.log(`   • Максимальное: ${max}`);
    console.log(`   • Сумма: ${sum}`);
    console.log(`   • Среднее: ${avg}`);
    
    console.log("\n==========================================");
    console.log("✅ Программа успешно завершена!");
}

main();