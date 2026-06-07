const Ciudad = require('./ciudad.model');
const Lugar = require('./lugar.model');

Ciudad.hasMany(Lugar, { foreignKey: 'ciudad_id', as: 'lugares' });
Lugar.belongsTo(Ciudad, { foreignKey: 'ciudad_id', as: 'ciudad' });

module.exports = { Ciudad, Lugar };
