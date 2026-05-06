export const generateNews = (startId = 1, count = 10) => {
  const categories = ['Технології', 'Наука', 'Спорт', 'Культура'];
  const titles = [
    'Нові досягнення у сфері штучного інтелекту',
    'Учені відкрили нову планету у сонячній системі',
    'Рекордний виступ на чемпіонаті світу',
    'Відкриття міжнародного фестивалю кіно',
    'Прорив у медицині: нові методи лікування',
    'Технологічний гігант представив новий смартфон',
    'Екологічна ініціатива охопила 50 країн',
    'Нова теорія у квантовій фізиці',
    'Спортсмен встановив світовий рекорд',
    'Виставка сучасного мистецтва відкрилась у столиці',
  ];

  return Array.from({ length: count }, (_, i) => {
    const idx = (startId + i - 1) % titles.length;
    const id = startId + i;
    return {
      id: String(id),
      title: `${titles[idx]} #${id}`,
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
      image: `https://picsum.photos/seed/${id}/600/300`,
      date: new Date(Date.now() - id * 3_600_000).toLocaleDateString('uk-UA'),
      category: categories[id % categories.length],
      author: 'Редакція',
    };
  });
};

export const initialNews = generateNews(1, 10);
