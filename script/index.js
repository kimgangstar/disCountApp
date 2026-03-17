//1. 상품가격 입력 D1
//2. 할인율 보기 클릭 D2
//3. 1번의 가격이 할인율 계산함수로 계산
//4. 3번 결과가 li에 출력 D3

//DOM 변수 3개
const moneyInput = document.querySelector('#money');
const resultBtn = document.querySelector('#result');
const disCountLi = document.querySelectorAll('.discount > li');
const resetBtn = document.querySelector('.reset');
console.log(moneyInput , resultBtn , disCountLi , resetBtn);
// moneyInput 변수 초기값 100원 대입
// input value = "100" > value 속성
moneyInput.value = ''; //객체.속성; 초기값 대입

//버튼 이벤트 (버튼에 동작을 넣어 함수 실행 시키는 목적)

//객체.addEventListener('이벤트','실행함수');
resultBtn.addEventListener('click',function(){
    // '이벤트' 했을때 실행하고 싶은 명령
    // alert('값을 입력하고 다시 버튼을 누르세요.');
    /* console.log(disCountFunc(moneyInput.value)); */
    disCountLi[0].textContent = `입력가 : ${moneyInput.value}원 `;
    disCountFunc(moneyInput.value);
});
resetBtn.addEventListener('click',resetFunc)

//초기값 또는 입력값에 따라 할인율을 계산하는 함수
function disCountFunc(price){
    disCountLi[1].textContent = `5% 할인율 : ${price * 0.95}\n`;
    disCountLi[2].textContent = `10% 할인율 : ${price * 0.9}\n`;
    disCountLi[3].textContent = `20% 할인율 : ${price * 0.8}\n`;
    disCountLi[4].textContent = `30% 할인율 : ${price * 0.7}\n`;
    disCountLi[5].textContent = `40% 할인율 : ${price * 0.6}\n`;
    disCountLi[6].textContent = `50% 할인율 : ${price * 0.5}\n`;
    return;
}

// 초기화 누르면 값이 사라지는 함수
function resetFunc (){
    disCountLi[0].textContent = '';
    disCountLi[1].textContent = '';
    disCountLi[2].textContent = '';
    disCountLi[3].textContent = '';
    disCountLi[4].textContent ='';
    disCountLi[5].textContent ='';
    disCountLi[6].textContent ='';
}