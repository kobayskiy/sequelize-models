const Sequelize = require('sequelize');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite',
    logging: false
});

const DataTypes = Sequelize.DataTypes;

const Collection = require('./Collection')(sequelize, DataTypes);
const Rarity = require('./Rarity')(sequelize, DataTypes);
const Item = require('./Item')(sequelize, DataTypes);

Collection.hasMany(Item, { foreignKey: 'collectionId' });
Item.belongsTo(Collection, { foreignKey: 'collectionId' });

Rarity.hasMany(Item, { foreignKey: 'rarityId' });
Item.belongsTo(Rarity, { foreignKey: 'rarityId' });

module.exports = {
    sequelize,
    Collection,
    Rarity,
    Item
};