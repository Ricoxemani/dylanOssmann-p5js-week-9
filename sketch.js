let grad1, grad2, grad3, grad4, grad5, grads, currGrad, max;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
  //gradients
  grad1 = [color("#ff0000"), color("#00ff00"), color("#0000ff"), color("#ff00ff")];
  grad2 = [color("#0097FF"), color("#00BB75"), color("#6C00FF")];
  grad3 = [color("#EB00FF"), color("#FF0004"), color("#FF6000")];
  grad4 = [color("#81FF00"), color("#FFB500"), color("#001AFF")];
  grad5 = [color("#EB00FF"), color("#6C00FF"), color("#EB00FF"), color("#00BB75")];
  //gradient array
  grads = [grad1, grad2, grad3, grad4, grad5];
  //picks random gradient
  currGrad = grads[int(random(0, grads.length - 1))];
  max = 0;
}

function draw() {
 //increases value to slide across screen
 max+= 5;
  //resets when max reaches end point
 if(max > width/(currGrad.length - 1)){
  max = 0;
  //sets gradient to different one than current
  while(true){
    let newGrad = grads[int(random(0, grads.length - 1))];
    if(newGrad != currGrad){
      currGrad = newGrad;
      break;
    }
  }
 }

 gradient(currGrad);
}

//draw gradient
function gradient(gradCol){
  
  //loop for each interpolation between color
  for(let i = 0; i < gradCol.length - 1; i++){
    //sets start/end color
    let c1 = gradCol[i];
    let c2 = gradCol[i+1];
    //draws lines interpolating between 2 colors
    for (let j = 0; j < width/(gradCol.length - 1); j++) {
     let c = lerpColor(c1, c2, j/width*(gradCol.length - 1));
     stroke(c);
     if(j < max){
       line(j+(i*width/(gradCol.length - 1)), 0, j+(i*width/(gradCol.length - 1)), height);
     }
   }
  }
  
  
}
