module.exports = (sequelize, DataTypes) => {
    return sequelize.define('Item', {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT
        },
        year: {
            type: DataTypes.INTEGER
        }
    });
};