const input = document.querySelector('.input')
const btn   = document.querySelector('.btn')
const gameTime = document.querySelector('.time')
const gameBox = document.querySelector('.game__box')
let score = 0
let time  = 0
let interval = 0
const colors = ['red', 'green','blue', 'yellow', 'purple']
const shapes = [
    'circle(50% at 50% 50%)',
    'polygon(50% 0%, 0% 100%, 100% 100%)',
    'polygon(0 0, 100% 0, 100% 100%, 0% 100%)';
];


btn.addEventListener('click', () => {
    if(input.value > 4) {
        time = input.value
        input.value = ''
        gameBox.innerHTML = ''
        score = 0
        clearInterval(interval)
        startGame()
    }else {
        alert('Вы ввели меньше 5 секунд')
    }
})

gameBox.addEventListener('click', (event) => {
    if(event.target.classList.contains('ball')) {
        score++
        event.target.remove()
        createBall()
    }
})


function startGame() {
    btn.disabled = true
    gameTime.innerHTML = time
    interval = setInterval(() => decreaseTime(), 1000)
    createBall()
}

function decreaseTime() {
    if(time == 1) {
        gameTime.innerHTML = 0
        endGame()
    }else {
        gameTime.innerHTML = --time
    }
}

function endGame() {
    btn.disabled = false
    gameBox.innerHTML = `<h2 class="result">Вы набрали ${score}</h2>`
}

function createBall() {
    let ball = document.createElement('div')
    ball.classList.add('ball')

    const size = random(20, 100)
    
    ball.style.width = size + 'px'
    ball.style.height = size + 'px'
    ball.style.background = randomColor(colors);
    
    let { width, height } = gameBox.getBoundingClientRect()
    
    let leftValue = random(0,width - size)
    let topValue  = random(0, height - size)
    
    ball.style.left = leftValue + 'px'
    ball.style.top = topValue + 'px'
    
    ball.style.clipPath = randomShapes(shapes)
    
    gameBox.append(ball)
}

function random(min,max) {
    return Math.floor(Math.random() * (max + 1 - min ) + min)
}

function randomColor(colors) {
    return colors[Math.floor(Math.random() * colors.length)]
}

function randomShapes(shapes) {
    return shapes[Math.floor(Math.random() * shapes.length)]
}

// const data = [‘Иван’, ‘Иванов’, ‘Отдел разработки’, ‘Программист’, 2000];
// function func(emp){
// 	let name 	= emp[0];
// 	let surname 	= emp[1];
// 	let department = emp[2];
// 	let position 	= emp[3];
// 	let salary 	= emp[4];
// 	console.log(name, surname, department, position, salary);
// }
// func(data);

const data = ['Иван', 'Иванов', 'Отдел разработки', 'Программист', 2000];

function first([name, surname, department, position, salary]) {
	console.log(name, surname, department, position, salary);
}
first(data);


// const data2 = [‘Иван’, ‘Иванов’, ‘Отдел разработки’, ‘Программист’, 2000];
// function func(emp){
// 	let name 	= emp[0];
// 	let surname 	= emp[1];
// 	let info 		= emp[2];
// 	console.log(name, surname, info);
// }
// func(data);

const data2 = ['Иван', 'Иванов', 'Отдел разработки', 'Программист', 2000];

function second([name, surname, info]) {
    console.log(name, surname, info);
}
second(data2)

// const data = [‘Иван’, ‘Иванов’, ‘Отдел разработки’];
// function func(emp){
// 	let name 		= emp[0];
// 	let surname 		= emp[1];
// 	let department 	= emp[2];

// 	let position;
// 	if(emp[3] !== undefined){
// 	position = emp[3];
// }
// else{
// 	position = ‘Junior’;
// }
// console.log(name, surname, department, position);
// }
// func(data);

const data3 = ['Иван', 'Иванов', 'Отдел разработки'];

function third([name, surname, department, position = 'Junior']) {
	console.log(name, surname, department, position);
}

third(data3);



