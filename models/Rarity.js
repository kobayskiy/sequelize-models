module.exports = (sequelize, DataTypes) => {
    return sequelize.define('Rarity', {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        multiplier: {
            type: DataTypes.FLOAT,
            allowNull: false
        }
    });
};