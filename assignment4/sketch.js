
let spells = [];
let spellTable;

let selectedSpell = null;
let scrollY = 0;
let maxScroll = 0;

let paperDots = [];
let harryFont;

function preload() {
  spellTable = loadTable(
    "data/harry_potter_spells.csv",
    "csv",
    "header"
  );

  harryFont = loadFont("fonts/HARRYP.TTF");
}

function setup() {
  createCanvas(1000, 700);

  textFont(harryFont);

  for (let i = 0; i < spellTable.getRowCount(); i++) {
    let name = spellTable.getString(i, "주문명");
    let count = spellTable.getNum(i, "등장_빈도");
    let effect = spellTable.getString(i, "효과");

    spells.push(new Spell(name, count, effect));
  }

  for (let i = 0; i < 500; i++) {
    paperDots.push({
      x: random(width),
      y: random(height),
      size: random(1, 4)
    });
  }

  arrangeSpells();
}

function draw() {
  drawPaper();

  fill(75, 45, 25);
  textAlign(CENTER, CENTER);
  textSize(30);
  text("THE SPELLS OF WIZARDING WORLD", width / 2, 45);


  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.rect(25, 105, width - 50, height - 235);
  drawingContext.clip();

  for (let i = 0; i < spells.length; i++) {
    spells[i].display();
  }

  drawingContext.restore();

  drawDescription();
}

function drawPaper() {
  background(235, 216, 177);

  noFill();
  stroke(100, 65, 35);
  strokeWeight(3);
  rect(12, 12, width - 24, height - 24);

  strokeWeight(1);
  rect(19, 19, width - 38, height - 38);
}

function arrangeSpells() {
  let x = 40;
  let y = 140;
  let rowHeight = 0;

  for (let spell of spells) {

    spell.size = map(spell.count, 1, 37, 14, 38);

    textSize(spell.size);

    let wordWidth = textWidth(spell.name);

    if (x + wordWidth > width - 40) {
      x = 40;
      y += rowHeight + 20;
      rowHeight = 0;
    }

    spell.x = x;
    spell.y = y;

    spell.w = wordWidth;
    spell.h = spell.size;

    x += wordWidth + 22;

    rowHeight = max(rowHeight, spell.size);
  }

  maxScroll = max(0, y + 60 - (height - 130));
}

function drawDescription() {
  noStroke();
  fill(80, 48, 27, 35);
  rect(25, height - 125, width - 50, 95);

  stroke(110, 75, 40);
  strokeWeight(1);
  line(35, height - 125, width - 35, height - 125);

  noStroke();
  fill(75, 45, 25);
  textAlign(LEFT, TOP);

  if (selectedSpell == null) {
    textSize(17);
    text("Select a spell to discover its magic.", 45, height - 105);

    textSize(12);
    text("Click on any incantation above.", 45, height - 75);

  } else {
    textSize(21);
    text(selectedSpell.name.toUpperCase(), 45, height - 108);

    textSize(13);
    text("Frequency: " + selectedSpell.count, 45, height - 78);
    
    textFont("Georgia");
    textSize(14);
    text(selectedSpell.effect, 220, height - 95, width - 270, 65);
    textFont(harryFont);
  }
}

function mousePressed() {
  if (mouseY < 105 || mouseY > height - 130) {
    return;
  }

  for (let spell of spells) {
    let screenY = spell.y - scrollY;

    if (
      mouseX >= spell.x - 5 &&
      mouseX <= spell.x + spell.w + 5 &&
      mouseY >= screenY - spell.h / 2 - 5 &&
      mouseY <= screenY + spell.h / 2 + 5
    ) {
      selectedSpell = spell;
      return;
    }
  }
}

function mouseWheel(event) {
  scrollY += event.delta;
  scrollY = constrain(scrollY, 0, maxScroll);

  return false;
}

class Spell {
  constructor(name, count, effect) {
    this.name = name;
    this.count = count;
    this.effect = effect;

    this.x = 0;
    this.y = 0;
    this.w = 0;
    this.h = 0;
    this.size = 14;
  }

  display() {
    let screenY = this.y - scrollY;

    let hovering =
      mouseX >= this.x - 5 &&
      mouseX <= this.x + this.w + 5 &&
      mouseY >= screenY - this.h / 2 - 5 &&
      mouseY <= screenY + this.h / 2 + 5;

    if (this == selectedSpell || hovering) {
      fill(145, 65, 35);
    } else {
      fill(75, 45, 25);
    }

    noStroke();
    textAlign(LEFT, CENTER);
    textSize(this.size);

    text(this.name, this.x, screenY);
  }
}
