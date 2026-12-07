module.exports = (sequelize, DataTypes) => {
    return sequelize.define('Collection', {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT
        }
    });
};