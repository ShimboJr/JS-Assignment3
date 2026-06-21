// Address Sort to LowerCase

const address = document.getElementById('dAddress');
const bAddress = document.getElementById('btnAddress');
const sAddress = document.getElementById('displayAddress');

bAddress.addEventListener('click', () =>{
    sAddress.textContent = address.value.toLowerCase();
    clr();
})


// Essay Cleaner

const essay = document.getElementById('essayFix');

essay.addEventListener('input', () => {
    const sEssay = document.getElementById('displayEssay');

    sEssay.textContent = essay.value.trim().replace(/\s+/g, " ");
})


// Discount Eligibility Checker

const btnDiscount = () => {
    const cart = document.getElementById('cartNo').value;
    const dDiscount = document.getElementById('displayDiscount');
    if (cart % 2 === 0) {
        dDiscount.textContent = `You're eligible for 10% discount`;
    } else {
        dDiscount.textContent = "Your cart does not contain even number of items";
    }
}


// Temperature Recording System

const btnTemp = () => {
    const cTemp = document.getElementById('tempNo').value;
    const dTemp = document.getElementById('displayTemp');

    if (cTemp <= 19) {
        dTemp.textContent = `${cTemp}℃ Temperature, the weather is currently Cold`;
    } else if (cTemp <= 28) {
        dTemp.textContent = `${cTemp}℃ Temperature, the weather is currently Warm`;
    } else {
        dTemp.textContent = `${cTemp}℃ Temperature, the weather is currently Hot`;
    }
}


// BMI Calculator

const calcBMI = () => {
    const weightNum = document.getElementById('weightInput');
    const heightNum = document.getElementById('heightNo');
    const resBMI = document.getElementById('valBMI');

    let w = Number(weightNum.value);
    let h = Number(heightNum.value);
    let fBMI = parseFloat(w/(h*h)).toFixed(1);

    if (fBMI < 18.5) {
        resBMI.innerHTML = `${fBMI} (Underweight)`;
    } else if (fBMI < 25) {
        resBMI.innerHTML = `${fBMI} <span style="color: darkgreen"> (Normal)</span>`;
    } else if (fBMI < 30) {
        resBMI.innerHTML = `${fBMI} (Overweight)`;
    } else {
        resBMI.innerHTML = `${fBMI} <span style="color: red"> (Obese)</span>`;
    }
}


// Username Validator

function isValidUsername(username) {
    return /^[a-zA-Z0-9_]+$/.test(username);
}

const btnUser = () => {
    const uName = document.getElementById('userName').value;
    const dUser = document.getElementById('displayUser');

    if (isValidUsername(uName.trim()) === true) {
        dUser.textContent = `Your username ${uName} is Valid`
    } else {
        dUser.textContent = `Your username ${uName} is Not Valid`
    }
}


// Luggage Weight Checker

const lInput = document.getElementById('luggageInput');

lInput.addEventListener('input', () => {
    const dLuggage = document.getElementById('valLuggage');

    if (lInput.value === "") {
        dLuggage.innerHTML = "";
    } else if (lInput.value < 20) {
        dLuggage.innerHTML = `${lInput.value}kg, Luggage Underweight`;
    } else if (lInput.value <= 30) {
        dLuggage.innerHTML = `${lInput.value}kg, Luggage Allowed`;
    } else {
        dLuggage.innerHTML = `${lInput.value}kg, Luggage Overweight`;
    }
})


// Email Validator

function isEmailValid(email) {
    if (typeof email !== 'string') return false;
    const trimmed = email.trim().toLowerCase();
    const domain = '@oauife.edu.ng';
    return trimmed.endsWith(domain) && trimmed.length > domain.length;
}

const btnEmail = () => {
    const uEmail = document.getElementById('userEmail').value;
    const dEmail = document.getElementById('displayEmail');

    if (uEmail.charAt(0) === '@') {
        dEmail.textContent = `Email Username is missing`
    } else if (isEmailValid(uEmail) === true) {
        dEmail.textContent = `Your email ${uEmail} is Valid`
    } else {
        dEmail.textContent = `Your email ${uEmail} is Not Valid, email domain must be "@oauife.edu.ng"`
    }
}

const sScore = document.getElementById('gScore');
const grade = document.getElementById('gDisplay');

const checkGrade = () => {
  let score = parseFloat(sScore.value).toFixed(2);

  if(score === '' || score < 0 || score > 5) {
    alert('Invalid Score Detected');
    return;
  }

  if(score <= 0.99) {
      grade.textContent = `Your CGPA is ${score} and Grade is Fail`;
    clr2();
  } else if(score <= 1.49) {
    grade.textContent = `Your CGPA is ${score} and Grade is Pass`;
    clr2();
  } else if(score <= 2.39) {
      grade.textContent = `Your CGPA is ${score} and Grade is Third Class`;
      clr2();
  } else if(score <= 3.49) {
      grade.textContent = `Your CGPA is ${score} and Grade is Second Class Lower`;
      clr2();
  } else if(score <= 4.49) {
      grade.textContent = `Your CGPA is ${score} and Grade is Second Class Upper`;
      clr2();
  } else {
      grade.textContent = `Your CGPA is ${score} and Grade is First Class`;
      clr2();
  }
}


const cl2 = () => {
    grade.textContent = 'Your Grade';
}

function clr2() {
    sScore.value = "";
}


const cl = () => {
    sAddress.textContent = 'Your Delivery Address';
}

function clr() {
    address.value = "";
}
