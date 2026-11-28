const PHOTO_COUNT = 25;
const DESCRIPTION = [
  'Красивый закат',
  'Прогулка по городу',
  'Мой любимый кот',
  'Отдых на море',
  'Путешествие в горы'
];

const NAMES = ['Артём',
  'Анна',
  'Мария',
  'Иван',
  'Елена'
];

const MESSAGES = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'
];

function getRandomInteger(min, max){
  const lower = Math.ceil(Math.min(min, max));
  const upper = Math.floor(Math.max(min, max));

  return Math.floor(Math.random() * (upper - lower + 1)) + lower;
}

function getRandomArrayElement(elements){
  return elements[getRandomInteger(0, elements.length - 1)];
}

let commentId = 0;

function createComment() {
  commentId++;
  const messageCount = getRandomInteger(1, 2);
  const messages = [];

  for (let i = 0; i < messageCount; i++){
    messages.push(getRandomArrayElement(MESSAGES));
  }

  return{
    id: commentId,
    avatar: `img/avatar-${getRandomInteger(1, 6)}.svg`,
    message: messages.join(' '),
    name: getRandomArrayElement(NAMES)
  };
}

function createPhoto(id) {
  const commentsCount = getRandomInteger(0, 30);
  const comments = [];

  for (let i = 0; i < commentsCount; i++){
    comments.push(createComment());
  }

  return{
    id: id,
    url: `photos/${id}.jpg`,
    description: getRandomArrayElement(DESCRIPTION),
    likes: getRandomInteger(15, 200),
    comments: comments
  };
}

const photos = [];

for (let i = 1; i <= PHOTO_COUNT; i++) {
  photos.push(createPhoto(i));
}

window.photos = photos;
