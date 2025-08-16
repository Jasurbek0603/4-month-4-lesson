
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


document.querySelectorAll(".img").forEach(el => {
  el.style.cssText = `
    width: 64px;
    height: 40px;
  `;
});

document.querySelectorAll(".title").forEach(el => {
  el.style.cssText = `
    font-family: 'Big Shoulders', 
    font-size: 40px;
    line-height: 100%;
    color: #f2f2f2;
    margin-top: 35px;
  `;
});


document.querySelectorAll(".text").forEach(el => {
  el.style.cssText = `
    font-family: 'Lexend Deca', 
    font-size: 15px;
    line-height: 25px;
    width: 212px;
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
