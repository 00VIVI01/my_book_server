// Подключаем библиотеки
const express = require('express');
const cors = require('cors');

// Загружаем наши данные о книгах
const booksData = [
  {
    "id": 1,
    "title": "Маленький принц",
    "author": "Антуан де Сент-Экзюпери",
    "description": "Философская сказка о мальчике с далёкой планеты, который путешествует по вселенной и познаёт суть любви, дружбы и человеческих отношений.",
    "genre": "Философская сказка",
    "year_published": 1943,
    "pages": 96,
    "cover_image_url": "https://drive.google.com/uc?export=download&id=1q5N4tfQ_DkNmIw53oZ0mwvJGZc3DM89I",
    "file_url": "https://drive.google.com/uc?export=download&id=1a38sbX27qRVtFaaUBcHnRKzonj4ujV8F",
    "file_format": "pdf",
    "file_size": 916000
  },
  {
    "id": 2,
    "title": "1984",
    "author": "Джордж Оруэлл",
    "description": "Антиутопический роман о тоталитарном обществе под постоянным контролем Большого Брата, где даже мысли преследуются полицией.",
    "genre": "Антиутопия",
    "year_published": 1949,
    "pages": 328,
    "cover_image_url": "https://drive.google.com/uc?export=download&id=1IQG6zWMJSFpVlGroK-s4NcVLMToI2_56",
    "file_url": "https://drive.google.com/uc?export=download&id=1E-V23DO0Y6Z05p55a-0kP788vaIXPPMq",
    "file_format": "pdf",
    "file_size": 1566000
  },
  {
    "id": 3,
    "title": "Идиот",
    "author": "Фёдор Достоевский",
    "description": "Роман о князе Льве Мышкине, добром и искреннем человеке, который сталкивается с жестокостью и лицемерием общества.",
    "genre": "Роман",
    "year_published": 1869,
    "pages": 640,
    "cover_image_url": "https://drive.google.com/uc?export=download&id=1nSkCgMHx8VBRKKdHA2vhEch5fFIbb6Yh",
    "file_url": "https://drive.google.com/uc?export=download&id=1nrejQg_VxcjXXbiLeoVUSiVhVGGaUf42",
    "file_format": "pdf",
    "file_size": 5229000
  },
  {
    "id": 4,
    "title": "Скотный двор",
    "author": "Джордж Оруэлл",
    "description": "Сатирическая повесть-притча о животных, которые свергли фермера и создали своё государство, постепенно скатывающееся к тирании.",
    "genre": "Сатира, притча",
    "year_published": 1945,
    "pages": 144,
    "cover_image_url": "https://drive.google.com/uc?export=download&id=1gfFFnNxRvwGGmrx1eWFapuqTyB9g010U",
    "file_url": "https://drive.google.com/uc?export=download&id=1cwognVaNc2UUlAKVxj78KCzuEgPoU5qj", 
    "file_format": "pdf",
    "file_size": 378000
  },
  {
    "id": 5,
    "title": "Преступление и наказание",
    "author": "Фёдор Достоевский",
    "description": "История бывшего студента Родиона Раскольникова, совершившего убийство из-за денег и своей теории.",
    "genre": "Роман",
    "year_published": 1866,
    "pages": 430,
    "cover_image_url": "https://drive.google.com/uc?export=download&id=1z-C5q3wSzyU643zmQspKop35Ngn9hS39",
    "file_url": "https://drive.google.com/uc?export=download&id=1gaUGo1LIDk34yC3xAGUyhz1rpXUFOmK6", 
    "file_format": "pdf",
    "file_size": 1873000
  },
  {
    "id": 6,
    "title": "Трудно быть богом",
    "author": "Аркадий и Борис Стругацкие",
    "description": "Фантастический роман о сотруднике института экспериментальной истории на планете, застрявшей в средневековье, и его нравственном выборе.",
    "genre": "Научная фантастика",
    "year_published": 1964,
    "pages": 224,
    "cover_image_url": "https://drive.google.com/uc?export=download&id=1_8EqWJjSQV5aikmHZfmePChrMEbD-zEV",
    "file_url": "https://drive.google.com/uc?export=download&id=1t0SJw1M-gz41I10IDAAznPbhDxzraEdX",
    "file_format": "pdf",
    "file_size": 1078000
  },
  {
    "id": 7,
    "title": "Фауст",
    "author": "Иоганн Вольфганг Гёте",
    "description": "Трагедия о докторе Фаусте, заключившем сделку с дьяволом Мефистофелем в обмен на безграничное знание и мирские наслаждения.",
    "genre": "Трагедия",
    "year_published": 1808,
    "pages": 512,
    "cover_image_url": "https://drive.google.com/uc?export=download&id=1x07x_d5voURKSO4_royeBmC-Vw0208Bu",
    "file_url": "https://drive.google.com/uc?export=download&id=1CY7QNAfISv_Ng-OfXu2P98c6jiW5BkTg ",
    "file_format": "pdf",
    "file_size": 2850000
  },
  {
    "id": 8,
    "title": "Человек, который смеётся",
    "author": "Виктор Гюго",
    "description": "Роман о Гуинплене, мальчике из знатного рода, изуродованном в детстве и ставшем бродячим артистом с вечной маской смеха на лице.",
    "genre": "Роман",
    "year_published": 1869,
    "pages": 480,
    "cover_image_url": "https://drive.google.com/uc?export=download&id=1HSWEO_7ZbGSnEYQSFSB8z6N3WHmyN70d",
    "file_url": "https://drive.google.com/uc?export=download&id=1LBQgRo-i5x0Fsvrnft0qeB-YoQeC-wLi",
    "file_format": "epub",
    "file_size": 699000
  }
]

// Создаем Express-приложение
const app = express();
const PORT = process.env.PORT || 3000;

// Разрешаем запросы с любого домена (чтобы телефон мог подключиться)
app.use(cors());
app.use(express.json());

// Роут для получения списка всех книг
app.get('/api/books', (req, res) => {
  res.json(booksData);
  console.log('Запрос на получение списка книг');
});

// Роут для получения данных об одной книге по ID
app.get('/api/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = booksData.find(b => b.id === bookId);

  if (book) {
    res.json(book);
  } else {
    res.status(404).json({ error: 'Книга не найдена' });
  }
});

// Обработчик для корневого пути (опционально, для проверки работы сервера)
app.get('/', (req, res) => {
  res.json({ message: 'My Book Library API is running!' });
});

// Централизованная обработка ошибок 404
app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

// Запускаем сервер!
app.listen(PORT, () => {
  console.log(`Сервер запущен на порту: ${PORT}`);
  console.log(`API книг доступно по адресу: http://localhost:${PORT}/api/books`);
});