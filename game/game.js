// 1. set up canvas/character object
let canvas = document.querySelector("canvas");
canvas.width = 500;
canvas.height = 500;

const character = {
    x: 10,
    y: 450,
    image: new Image(),
    velocityY: 0
}

const obstacle = {
    x: 300,
    y: 450,
    image: new Image()
}

const gravity = 0.3;

let context = canvas.getContext("2d");

//load image
character.image.src = "images/charmander.png";
character.image.onload = function () {
    context.drawImage(character.image, character.x, character.y, 50, 50);
}

//game loop
requestAnimationFrame(update);

function update() {
    requestAnimationFrame(update);

    //clear screen
    context.clearRect(0, 0, 500, 500);

    //change character position
    character.velocityY += gravity;
    character.y = Math.min(character.velocityY + character.y, 450);

    //redraw character
    context.drawImage(character.image, character.x, character.y, 50, 50);

    //detect collision

}

window.addEventListener("keydown", e => {
    if (e.code == "Space") {
        character.velocityY -= 10;
        console.log(character.y);
    }
})