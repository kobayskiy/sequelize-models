const { sequelize, Collection, Rarity, Item } = require('./models');

async function seed() {
    try {
        await sequelize.sync({ force: true });

        await Collection.bulkCreate([
            {
                name: 'Космос',
                description: 'Коллекция предметов космической тематики'
            },
            {
                name: 'Фэнтези',
                description: 'Коллекция фантастических предметов'
            },
            {
                name: 'Автомобили',
                description: 'Коллекция моделей автомобилей'
            },
            {
                name: 'Животные',
                description: 'Коллекция фигурок животных'
            }
        ]);

        await Rarity.bulkCreate([
            { name: 'Обычная', multiplier: 1.0 },
            { name: 'Необычная', multiplier: 1.5 },
            { name: 'Редкая', multiplier: 2.5 },
            { name: 'Легендарная', multiplier: 5.0 }
        ]);

        await Item.bulkCreate([
            {
                name: 'Лунный камень',
                description: 'Редкий камень с поверхности Луны',
                year: 2020,
                collectionId: 1,
                rarityId: 3
            },
            {
                name: 'Звёздная карта',
                description: 'Карта далёких галактик',
                year: 2021,
                collectionId: 1,
                rarityId: 2
            },
            {
                name: 'Меч дракона',
                description: 'Легендарный магический меч',
                year: 2022,
                collectionId: 2,
                rarityId: 4
            },
            {
                name: 'Спортивный автомобиль',
                description: 'Коллекционная модель автомобиля',
                year: 2023,
                collectionId: 3,
                rarityId: 1
            },
            {
                name: 'Золотой лев',
                description: 'Коллекционная фигурка льва',
                year: 2024,
                collectionId: 4,
                rarityId: 3
            }
        ]);

        console.log('База данных успешно заполнена!');
    } catch (error) {
        console.error('Ошибка:', error);
    }
}

seed();