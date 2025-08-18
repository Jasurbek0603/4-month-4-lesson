// first category

const section = document.createElement("section");
section.className = "container";
document.body.append(section);

const div = document.createElement("div");
div.className = "child";
section.append(div);

const img = document.createElement("img");
img.src = "images/first.svg";
img.className = "img";
div.append(img);

const h2 = document.createElement("h2");
h2.className = "title";
h2.textContent = "SEDANS";
div.append(h2);

const p = document.createElement("p");
p.className = "text";
p.textContent =
  "Choose a sedan for its affordability and excellent fuel economy. Ideal for cruising in the city or on your next road trip.";
div.append(p);

const button = document.createElement("button");
button.className = "button";
button.textContent = "Learn More";
div.append(button);

//  second category

const div2 = document.createElement("div");
div2.className = "child";
section.append(div2);

const img2 = document.createElement("img");
img2.src = "images/second.svg";
img2.className = "img";
div2.append(img2);

const secondh2 = document.createElement("h2");
secondh2.className = "title";
secondh2.textContent = "SUVS";
div2.append(secondh2);

const p2 = document.createElement("p");
p2.className = "text";
p2.textContent =
  "Take an SUV for its spacious interior, power, and versatility. Perfect for your next family vacation and off-road adventures.";
div2.append(p2);

const button2 = document.createElement("button");
button2.className = "button";
button2.textContent = "Learn More";
div2.append(button2);

// third category
const div3 = document.createElement("div");
div3.className = "child";
section.append(div3);

const img3 = document.createElement("img");
img3.src = "images/third.svg";
img3.className = "img";
div3.append(img3);

const thirdh2 = document.createElement("h2");
thirdh2.className = "title";
thirdh2.textContent = "LUXURY";
div3.append(thirdh2);

const p3 = document.createElement("p");
p3.className = "text";
p3.textContent =
  "Cruise in the best car brands without the bloated prices. Enjoy the enhanced comfort of a luxury rental and arrive in style. ";
div3.append(p3);

const button3 = document.createElement("button");
button3.className = "button";
button3.textContent = "Learn More";
div3.append(button3);

// style css 

const elbody = document.querySelector("body");
elbody.style.cssText = `
  margin: 0;
  padding: 0;
  box-sizing: border-box;
`;

const elcontainer = document.querySelector(".container");
elcontainer.style.cssText = `
  width: 90%;
  margin: auto;
  display: flex;
  margin-top: 150px;
  gap: 20px;
`;

document.querySelectorAll(".child").forEach((el, i) => {
  const Colors = ["#e28625", "#006971", "#004140"];
  el.style.cssText = `
    width: 307px;
    height: 500px;
    background-color: ${Colors[i]};
    display: flex;
    flex-direction: column;
    padding-top: 48px;
    padding-left: 48px;
    border-radius: 10px;
  `;
});

document.querySelectorAll(".img").forEach((el) => {
  el.style.cssText = `
    width: 64px;
    height: 40px;
  `;
});

document.querySelectorAll(".title").forEach((el) => {
  el.style.cssText = `
    font-family: 'Big Shoulders', 
    font-size: 40px;
    line-height: 100%;
    color: #f2f2f2;
    margin-top: 35px;
  `;
});

document.querySelectorAll(".text").forEach((el) => {
  el.style.cssText = `
    font-family: 'Lexend Deca', 
    font-size: 15px;
    line-height: 25px;
    width: 212px;
    height: 125px;
    color: #ffffff;
    margin-top: 25px;
  `;
});

document.querySelectorAll(".button").forEach((el, i) => {
  const colors = ["#e28625", "#006971", "#004140"];
  el.style.cssText = `
    width: 146px;
    height: 48px;
    border-radius: 30px;
    margin-top: auto;
    margin-bottom: 40px;
    border: none;
    font-size: 15px;
    line-height: 25px;
    color: ${colors[i]};
    background-color: #fff;
  `;
});
