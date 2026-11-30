/* eslint-disable brace-style */
function checkLengthStr(checkStr, lengthStr) {
  if (typeof checkStr === 'string'){
    if (checkStr.length <= lengthStr){
      return true;
    }else { return false; }
  } else { return false; }
}

checkLengthStr('Привет', 10);
checkLengthStr('проверяемая строка', 20);
checkLengthStr('проверяемая строка', 10);

function checkLengthStrWithoutSpace(checkStr, lengthStr) {
  if (typeof checkStr === 'string'){
    const newStr = checkStr.replaceAll(' ','');
    if (newStr.length <= lengthStr){
      return true;
    }else { return false; }
  } else { return false; }
}

checkLengthStrWithoutSpace('про веряемая стр ока', 20);

function checkPalindrom(inStr) {
  const newStr = inStr.replaceAll(' ','').toLowerCase();
  let reversedStr = '';
  for (let i = newStr.length - 1; i >= 0; i--) {
    reversedStr += newStr[i];
  }
  return newStr === reversedStr;
}

checkPalindrom('Лёша на полке клопа нашёл');
checkPalindrom('ТоПот');
checkPalindrom('njGjn');
checkPalindrom('кот ');

// 5.16. Функции возвращаются

function getMinutes(time){
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

function checkTime(startTime, endTime, startMet, lengthMet){

  const startTimeMinutes = getMinutes(startTime);
  const endTimeMinutes = getMinutes(endTime);
  const startMetMinutes = getMinutes(startMet);

  const endOfMeeting = startMetMinutes + lengthMet;

  return startTimeMinutes <= startMetMinutes && endTimeMinutes >= endOfMeeting;
}

checkTime('08:00', '17:30', '14:00', 90); // true
checkTime('8:0', '10:0', '8:0', 120); // true
checkTime('08:00', '14:30', '14:00', 90); // false
checkTime('14:00', '17:30', '08:0', 90); // false
checkTime('8:00', '17:30', '08:00', 900); // false
