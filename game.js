//GameObject Constructor
function GameObject(spritesheet, x, y, width, height, timePerFrame, numberOfFrames) {
    this.spritesheet = spritesheet;
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.timePerFrame = timePerFrame;
    this.numberOfFrames = numberOfFrames || 1;

    this.frameIndex = 0;

    this.lastUpdate = Date.now();

    this.update = function() {
        if(Date.now() - this.lastUpdate > this.timePerFrame) {
            this.frameIndex++;
            if(this.frameIndex >= this.numberOfFrames) {
                this.frameIndex = 0;
            }
            this.lastUpdate = Date.now();
        }
    }

    this.draw = function(context) {
        context.drawImage(this.spritesheet,
            this.frameIndex*this.width/this.numberOfFrames,
            0,
            this.width/this.numberOfFrames, 
            this.height,
            x,
            y, 
            this.width/this.numberOfFrames,
            this.height);
    }
}

//Game Loop
function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}

function update() {

}

function draw() {

}

// The Hero
var hero;
var heroSpritesheet = new Image();
heroSpritesheet.src = "heroSpritesheet.png";

window.onload = function() {
    canvas = document.getElementById("canvasHolder");
    context = canvas.getContext("2d");

    hero = new GameObject(heroSpritesheet, 
        0, 
        0, 
        1536, 
        256, 
        90, 
        6);
    loop();
}
    
function update() {
    hero.update();
}
function draw() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    hero.draw(context);
}
