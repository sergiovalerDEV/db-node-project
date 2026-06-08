require('dotenv').config();
const app = require('./src/app');
const sequelize = require('./src/config/database');
const seed = require('./src/seed'); 

const PORT = process.env.PORT || 3000;

const start = async () => {
    try {
        await sequelize.sync({ force: true });
        //Dejamos ese force a true solamente para desarrollo
        console.log('Tablas creadas');

        await seed();

        app.listen(PORT, () => console.log(`Server en http://localhost:${PORT}`));
    } catch (err) {
        console.error('Error:', err);
    }
};

start();