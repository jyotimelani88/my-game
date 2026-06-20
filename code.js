

var p5Inst = new p5(null, 'sketch');

window.preload = function () {
  initMobileControls(p5Inst);

  p5Inst._predefinedSpriteAnimations = {};
  p5Inst._pauseSpriteAnimationsByDefault = false;
  var animationListJSON = {"orderedKeys":["abf83bd7-4285-4f30-8359-b1f53df175aa"],"propsByKey":{"abf83bd7-4285-4f30-8359-b1f53df175aa":{"name":"tennisball_1","sourceUrl":"assets/api/v1/animation-library/gamelab/j.BvyKc65wMMqZSB1GWQZm.J8DQG6ukA/category_sports/tennisball.png","frameSize":{"x":393,"y":394},"frameCount":1,"looping":true,"frameDelay":2,"version":"j.BvyKc65wMMqZSB1GWQZm.J8DQG6ukA","categories":["sports"],"loadedFromSource":true,"saved":true,"sourceSize":{"x":393,"y":394},"rootRelativePath":"assets/api/v1/animation-library/gamelab/j.BvyKc65wMMqZSB1GWQZm.J8DQG6ukA/category_sports/tennisball.png"}}};
  var orderedKeys = animationListJSON.orderedKeys;
  var allAnimationsSingleFrame = false;
  orderedKeys.forEach(function (key) {
    var props = animationListJSON.propsByKey[key];
    var frameCount = allAnimationsSingleFrame ? 1 : props.frameCount;
    var image = loadImage(props.rootRelativePath, function () {
      var spriteSheet = loadSpriteSheet(
          image,
          props.frameSize.x,
          props.frameSize.y,
          frameCount
      );
      p5Inst._predefinedSpriteAnimations[props.name] = loadAnimation(spriteSheet);
      p5Inst._predefinedSpriteAnimations[props.name].looping = props.looping;
      p5Inst._predefinedSpriteAnimations[props.name].frameDelay = props.frameDelay;
    });
  });

  function wrappedExportedCode(stage) {
    if (stage === 'preload') {
      if (setup !== window.setup) {
        window.setup = setup;
      } else {
        return;
      }
    }
// -----

//creating sprites
var ball = createSprite(200, 200,25,25);
ball.setAnimation("tennisball_1");
ball.scale=0.10;
//creating paddles
var playerpaddle = createSprite(200, 330,110,25);
var robotpaddle = createSprite(200, 60,110,25);
//creating goals

var playergoal = createSprite(200, 380,100,30);
var robotgoal = createSprite(200, 10,100,30);
//giving colours to shapes
playerpaddle.shapeColor="blue"
robotpaddle.shapeColor="red"
playergoal.shapeColor="yellow"
robotgoal.shapeColor="yellow"


var gameState = "Serve";
var robotscore =0;
var playerscore = 0;



function draw() {
background("green");
drawnet();
drawSprites();
  if(gameState == "Serve"){
    
  textSize(20);
  textFont("Verdana");
  text("Press space to start", 110, 300);
}
  textFont("Verdana");
  textSize(20);
  text(robotscore, 10, 240);
  text(playerscore, 10, 180);




if (keyDown("right")) {
playerpaddle.x=playerpaddle.x+10 
}
if (keyDown("LEFT")) {
playerpaddle.x=playerpaddle.x-10  
}
robotpaddle.x=ball.x
ball.bounceOff(playerpaddle);
ball.bounceOff(robotpaddle);

createEdgeSprites();
ball.bounceOff(rightEdge);
ball.bounceOff(leftEdge);
ball.bounceOff(topEdge)
ball.bounceOff(bottomEdge)


if (keyDown("space") && (gameState == "Serve")) {
    serveball()
   stopSound("assets/category_loops/show_me_a_hero_middle_loop.mp3");
    sound()
    gameState= "play";        
  }

 
  if (ball.isTouching(robotgoal)){
playerscore = playerscore+1
}
 if ( ball.isTouching(playergoal)) {
 robotscore=robotscore+1  
 
 resetball()
 gameState="Serve"
 }  
  
if (robotscore>=2) {
  gameState="end"
  stopSound("assets/category_loops/show_me_a_hero_middle_loop.mp3");
  
 
}
if (gameState=="end") {

text("gameover", 150, 300);
text("press r to restart", 125, 350);
textSize(100);
textSize(100);
stopSound("assets/category_loops/show_me_a_hero_middle_loop.mp3");
sound1()                                                                                                                                                                                                                                                                                                                                                                                                
    }
  if (keyWentDown("r")&& gameState=="end") {
  gameState="Serve"
  
  }
if (keyWentDown("r")) {
 robotscore=0 
 stopSound("assets/category_loops/misguided_rabbit_chase_minimal_loop.mp3");
  
        }
 
  
}
function drawnet(){
  for(i=0; i<= 400; i=i+20)
    line(i,200,i + 15,200)
  }
function resetball() {
 ball.x = 200;
 ball.y = 200;
 ball.setVelocity(0, 0 ); 
}
function serveball() {
 ball.velocityY = 5.5;
ball.velocityX = 5.5; 
}
function sound() {
 playSound("assets/category_loops/show_me_a_hero_middle_loop.mp3", true); 
}
function sound1() {
 playSound("assets/category_loops/misguided_rabbit_chase_minimal_loop.mp3", false );  
}










// -----
    try { window.draw = draw; } catch (e) {}
    switch (stage) {
      case 'preload':
        if (preload !== window.preload) { preload(); }
        break;
      case 'setup':
        if (setup !== window.setup) { setup(); }
        break;
    }
  }
  window.wrappedExportedCode = wrappedExportedCode;
  wrappedExportedCode('preload');
};

window.setup = function () {
  window.wrappedExportedCode('setup');
};
