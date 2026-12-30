const $ = (id) => document.getElementById(id);
const NAME = "김도아"; // 주인공 이름은 고정
let turn = 0;
let over = false;

function say(text) {
  $("line").textContent = text;
}

$("start").addEventListener("click", () => {
  turn = 0;
  over = false;
  $("foe").value = 100;
  $("ipad").hidden = false;
  $("ipad").classList.remove("taken");
  $("student").classList.remove("caught");
  $("teacher").style.left = "80%";
  $("start").hidden = true;
  setButtons(false);
  say(`${NAME}: "딱 한 판만 해야지." 기술을 골라 보자!`);
});

function setButtons(disabled) {
  document.querySelectorAll("[data-move]").forEach((b) => (b.disabled = disabled));
}

document.querySelectorAll("[data-move]").forEach((button) => {
  button.addEventListener("click", () => {
    if (over) return;
    turn++;
    const move = button.dataset.move;

    if (move === "attack") $("foe").value -= 25;
    if (move === "special") $("foe").value -= 40;
    // 3번째 행동, 또는 이기기 직전에 걸린다
    if (turn >= 3 || $("foe").value <= 20) return caught();

    $("teacher").style.left = turn === 1 ? "68%" : "55%";
    const warning = turn === 1 ? "선생님이 뒤를 돌아보셨다." : "선생님 발소리가 가까워진다…";
    const action = move === "hide" ? "얼른 책 밑에 숨겼다." : "공격 성공!";
    say(`${action} ${warning}`);
  });
});

function caught() {
  over = true;
  setButtons(true);
  $("teacher").style.left = "30%";
  $("student").classList.add("caught");
  say(`선생님: "${NAME}! 수업 시간에 뭐 하는 거니?"`);

  setTimeout(() => {
    $("ipad").classList.add("taken");
    say(`선생님: "아이패드는 수업 끝나고 교무실로 찾으러 오렴." ${NAME}: "아… 거의 이겼는데!"`);
    $("start").textContent = "다시 하기";
    $("start").hidden = false;
  }, 2000);
}
