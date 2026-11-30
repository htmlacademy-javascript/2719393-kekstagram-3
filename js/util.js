function getRandomInteger(min, max){
  const lower = Math.ceil(Math.min(min, max));
  const upper = Math.floor(Math.max(min, max));

  return Math.floor(Math.random() * (upper - lower + 1)) + lower;
}

function getRandomArrayElement(elements){
  return elements[getRandomInteger(0, elements.length - 1)];
}

export {getRandomInteger, getRandomArrayElement};
