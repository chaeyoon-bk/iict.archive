
let symbols = [
  {glyph:"☉",name:"금",id:"gold"},
  {glyph:"☽",name:"은",id:"silver"},
  {glyph:"☿",name:"수은",id:"mercury"},
  {glyph:"♀",name:"구리",id:"copper"},
  {glyph:"♂",name:"철",id:"iron"},
  {glyph:"♃",name:"주석",id:"tin"},
  {glyph:"♄",name:"납",id:"lead"},
  {glyph:"♆",name:"해왕성",id:"neptune"},
  {glyph:"🜂",name:"불",id:"fire"},
  {glyph:"🜄",name:"물",id:"water"},
  {glyph:"🜁",name:"공기",id:"air"},
  {glyph:"🜃",name:"흙",id:"earth"},
  {glyph:"🜍",name:"황",id:"sulfur"},
  {glyph:"🜔",name:"소금",id:"salt"},
  {glyph:"O",name:"산소",id:"oxygen"},
  {glyph:"H",name:"수소",id:"hydrogen"},
  {glyph:"C",name:"탄소",id:"carbon"},
  {glyph:"N",name:"질소",id:"nitrogen"}
];

let slots = [null,null,null,null,null,null];

let selected = -1;
let dragging = false;
let newSymbol = false;
let draggedSymbol = null;
let draggedFromSlot = -1;

let cx = 480;
let cy = 355;
let circleRadius = 225;
let targetRadius = 165;

let detectedShape = null;

let shapeRules = {
  3:{name:"TRIANGLE"},
  4:{name:"SQUARE"},
  6:{name:"HEXAGRAM"}
};

let squarePatterns = [
  [0,1,3,4],
  [1,2,4,5],
  [2,3,5,0]
];

let reactions = [
  {
    ingredients:["mercury","sulfur"],
    name:"진사",
    formula:"HgS"
  },
  {
    ingredients:["copper","tin"],
    name:"청동",
    formula:"Cu + Sn"
  },
  {
    ingredients:["iron","sulfur"],
    name:"황화철",
    formula:"FeS"
  },
  {
    ingredients:["lead","sulfur"],
    name:"황화납",
    formula:"PbS"
  },
  {
    ingredients:["silver","sulfur"],
    name:"황화은",
    formula:"Ag₂S"
  },
  {
    ingredients:["gold","mercury"],
    name:"금 아말감",
    formula:"Au-Hg"
  },
  {
    ingredients:["carbon","oxygen"],
    name:"이산화탄소",
    formula:"CO₂"
  },
  {
    ingredients:["hydrogen","oxygen"],
    name:"물",
    formula:"H₂O"
  },
  {
    ingredients:["iron","oxygen","water"],
    name:"산화철",
    formula:"Fe₂O₃ · xH₂O",
    shape:"TRIANGLE"
  },
  {
    ingredients:["silver","salt","water"],
    name:"염화은",
    formula:"AgCl",
    shape:"TRIANGLE"
  },
  {
    ingredients:["fire","water"],
    name:"수증기",
    formula:"H₂O (g)"
  },
  {
    ingredients:["water","earth"],
    name:"점토",
    formula:"Clay"
  },
  {
    ingredients:["fire","earth"],
    name:"용융물",
    formula:"Molten Matter"
  },
  {
    ingredients:["air","water"],
    name:"안개",
    formula:"Mist"
  },
  {
    ingredients:["carbon","oxygen","fire"],
    name:"연소",
    formula:"-",
    shape:"TRIANGLE"
  }
];

function setup(){
  createCanvas(900,700);
  textFont("Georgia");
  textAlign(CENTER,CENTER);
}

function draw(){
  background(242, 240, 235);

  drawHeader();
  drawLibrary();
  drawCircle();

  detectedShape = analyzeShape();

  drawConnections();
  drawSlots();
  drawPlacedSymbols();
  drawResult();
  drawFooter();

  if(dragging && draggedSymbol){
    drawSymbol(mouseX,mouseY,draggedSymbol,true);
  }
}

function drawHeader(){
  noStroke();
  fill(55,44,31);
  textStyle(BOLD);
  textSize(25);
  text("ALCHEMY LAB",450,35);

  textStyle(NORMAL);
  textSize(10);
  fill(130,105,73);
  text("기호를 드래그해서 반응을 만들어보세요.",450,57);

  stroke(214, 206, 190);
  line(20,78,880,78);
}

function drawLibrary(){
  noStroke();
  fill(65,52,38);
  textStyle(BOLD);
  textSize(14);
  text("SYMBOLS",110,105);
  textStyle(NORMAL);

  for(let i=0;i<symbols.length;i++){

    let col=i%2;
    let row=floor(i/2);

    let x=20+col*100;
    let y=125+row*59;

    fill(232,222,200);
    stroke(214, 206, 190);
    strokeWeight(1);
    rect(x,y,88,52,5);

    noStroke();
    fill(67,53,37);
    textSize(25);
    text(symbols[i].glyph,x+25,y+25);

    textSize(11);
    text(symbols[i].name,x+61,y+26);
  }
}

function drawCircle(){
  push();
  translate(cx,cy);

  noFill();
  stroke(214, 206, 190);
  strokeWeight(2);
  circle(0,0,circleRadius*2);

  strokeWeight(1);
  circle(0,0,390);
  circle(0,0,300);

  stroke(214, 206, 190,130);

  for(let i=0;i<72;i++){
    let a=TWO_PI*i/72;
    let r1=targetRadius-4;
    let r2=targetRadius+4;

    line(
      cos(a)*r1,
      sin(a)*r1,
      cos(a)*r2,
      sin(a)*r2
    );
  }

  drawingContext.setLineDash([3,6]);
  circle(0,0,targetRadius*2);
  drawingContext.setLineDash([]);

  stroke(214, 206, 190);
  circle(0,0,65);
  circle(0,0,45);

  noStroke();
  fill(151,116,68);
  textSize(16);
  text("✧",0,0);

  pop();
}

function getSlotPosition(index){
  let a=-HALF_PI+TWO_PI*index/6;

  return {
    x:cx+cos(a)*targetRadius,
    y:cy+sin(a)*targetRadius
  };
}

function drawConnections(){

  if(hasTriangle([0,2,4])){
    drawTriangle([0,2,4]);
  }

  if(hasTriangle([1,3,5])){
    drawTriangle([1,3,5]);
  }

  if(slots.every(s=>s!==null)){
    noStroke();
    fill(174,112,42,150);
    circle(cx,cy,7);
  }

  for(let pattern of squarePatterns){
    if(hasTriangle(pattern)){
      drawPolygon(pattern);
    }
  }
}

function hasTriangle(indices){
  return indices.every(i=>slots[i]!==null);
}

function drawTriangle(indices){
  noFill();
  stroke(214, 206, 190);
  strokeWeight(2.5);

  beginShape();

  for(let i of indices){
    let p=getSlotPosition(i);
    vertex(p.x,p.y);
  }

  endShape(CLOSE);
}

function drawPolygon(indices){
  noFill();
  stroke(214, 206, 190);
  strokeWeight(2.5);

  let points=indices.map(i=>getSlotPosition(i));

  points.sort((a,b)=>{
    return atan2(a.y-cy,a.x-cx)-
           atan2(b.y-cy,b.x-cx);
  });

  beginShape();

  for(let p of points){
    vertex(p.x,p.y);
  }

  endShape(CLOSE);
}

function drawSlots(){

  for(let i=0;i<6;i++){

    let p=getSlotPosition(i);

    stroke(214, 206, 190);
    strokeWeight(1.2);
    fill(244,237,219);
    circle(p.x,p.y,46);

    if(slots[i]===null &&
       !(dragging && draggedFromSlot===i)){

      noStroke();
      fill(151,116,68);
      textSize(13);
      text(i+1,p.x,p.y);
    }
  }
}

function drawPlacedSymbols(){

  for(let i=0;i<6;i++){

    if(slots[i]===null) continue;

    let p=getSlotPosition(i);

    drawSymbol(
      p.x,
      p.y,
      slots[i],
      i===selected
    );
  }
}

function drawSymbol(x,y,s,isSelected){

  push();
  translate(x,y);

  if(isSelected){
    noFill();
    stroke(214, 206, 190);
    strokeWeight(2);
    circle(0,0,47);
  }

  noStroke();
  fill(55,44,31);
  textSize(31);
  text(s.glyph,0,0);

  pop();
}

function analyzeShape(){

  let count=slots.filter(s=>s!==null).length;

  if(count===6){
    return {name:"HEXAGRAM"};
  }

  if(hasTriangle([0,2,4]) ||
     hasTriangle([1,3,5])){
    return {name:"TRIANGLE"};
  }

  for(let pattern of squarePatterns){
    if(hasTriangle(pattern)){
      return {name:"SQUARE"};
    }
  }

  return null;
}

function findReaction(){

  let placed=slots.filter(s=>s!==null);

  if(placed.length<2) return null;

  let ids=placed.map(s=>s.id).sort();

  for(let r of reactions){

    let required=[...r.ingredients].sort();

    if(JSON.stringify(ids)!==JSON.stringify(required)){
      continue;
    }

    if(r.shape==="TRIANGLE"){

      if(
        !hasTriangle([0,2,4]) &&
        !hasTriangle([1,3,5])
      ){
        continue;
      }
    }

    return r;
  }

  return null;
}

function drawResult(){

  let panelCenter=817.5;

  stroke(214, 206, 190);
  line(735,95,735,640);

  noStroke();
  fill(65,52,38);
  textStyle(BOLD);
  textSize(14);
  text("RESULT",panelCenter,120);
  textStyle(NORMAL);

  let result=findReaction();

  if(!result) return;

  fill(55,44,31);
  textStyle(BOLD);
  textSize(22);
  textAlign(CENTER,CENTER);
  text(result.name,panelCenter,190);

  textStyle(NORMAL);
  fill(160,111,48);
  textSize(16);
  text(result.formula,panelCenter,235);

  textAlign(CENTER,CENTER);
}

function drawFooter(){
  stroke(214, 206, 190);
  line(20,660,880,660);
}

function mousePressed(){

  for(let i=0;i<6;i++){

    if(slots[i]===null) continue;

    let p=getSlotPosition(i);

    if(dist(mouseX,mouseY,p.x,p.y)<25){

      selected=i;
      dragging=true;
      newSymbol=false;
      draggedFromSlot=i;

      draggedSymbol=slots[i];
      slots[i]=null;

      return;
    }
  }

  for(let i=0;i<symbols.length;i++){

    let col=i%2;
    let row=floor(i/2);

    let x=20+col*100;
    let y=125+row*59;

    if(
      mouseX>x && mouseX<x+88 &&
      mouseY>y && mouseY<y+52
    ){

      draggedSymbol={
        ...symbols[i]
      };

      dragging=true;
      newSymbol=true;
      draggedFromSlot=-1;
      selected=-1;

      return;
    }
  }

  selected=-1;
}

function mouseDragged(){
  if(!dragging) return;
}

function mouseReleased(){

  if(!dragging) return;

  let targetIndex=getSlotAt(mouseX,mouseY);

  if(targetIndex!==-1){

    if(newSymbol){

      slots[targetIndex]=draggedSymbol;

    } else {

      if(draggedFromSlot!==-1){

        let displaced=slots[targetIndex];

        slots[targetIndex]=draggedSymbol;

        if(displaced!==null){
          slots[draggedFromSlot]=displaced;
        }
      }
    }

    selected=targetIndex;

  } else {

    selected=-1;
  }

  dragging=false;
  newSymbol=false;
  draggedSymbol=null;
  draggedFromSlot=-1;
}

function getSlotAt(mx,my){

  for(let i=0;i<6;i++){

    let p=getSlotPosition(i);

    if(dist(mx,my,p.x,p.y)<27){
      return i;
    }
  }

  return -1;
}

function keyPressed(){

  if(keyCode===BACKSPACE || keyCode===DELETE){

    if(selected!==-1){
      slots[selected]=null;
      selected=-1;
    }

    return false;
  }

  if(key==="c" || key==="C"){

    slots=[null,null,null,null,null,null];
    selected=-1;

    dragging=false;
    newSymbol=false;
    draggedSymbol=null;
    draggedFromSlot=-1;
  }
}
