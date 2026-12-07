const { Item, Collection, Rarity } = require('./models');

async function queries() {
    try {
        const items = await Item.findAll();
        console.log('Все предметы:', items);

        const item = await Item.findByPk(1);
        console.log('Предмет с ID 1:', item);

        const rareItems = await Item.findAll({
            where: {
                rarityId: 3
            }
        });
        console.log('Редкие предметы:', rareItems);

        const itemsWithDetails = await Item.findAll({
            include: [Collection, Rarity]
        });
        console.log('Предметы с подробной информацией:', itemsWithDetails);

        const newItem = await Item.create({
            name: 'Космический кристалл',
            description: 'Неизвестный кристалл из космоса',
            year: 2025,
            collectionId: 1,
            rarityId: 4
        });
        console.log('Создан новый предмет:', newItem);

    } catch (error) {
        console.error('Ошибка:', error);
    }
}

queries();