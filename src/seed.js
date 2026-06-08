const { Ciudad, Lugar } = require('./models');

const seed = async () => {
    const madrid = await Ciudad.create({
        name: 'Madrid',
        country: 'España',
        description: 'Capital de España',
        coordinates: { lat: 40.4168, lng: -3.7038 },
        timestamp: Date.now(),
        habitants: 3300000,
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Madrid_Skyline_II.jpg/800px-Madrid_Skyline_II.jpg',
    });

    const barcelona = await Ciudad.create({
        name: 'Barcelona',
        country: 'España',
        description: 'Capital de Cataluña',
        coordinates: { lat: 41.3874, lng: 2.1686 },
        timestamp: Date.now(),
        habitants: 1600000,
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Aerial_view_of_Barcelona%2C_Spain.jpg/800px-Aerial_view_of_Barcelona%2C_Spain.jpg',
    });

    const zaragoza = await Ciudad.create({
        name: 'Zaragoza',
        country: 'España',
        description: 'Capital de Aragón',
        coordinates: { lat: 41.6488, lng: -0.8891 },
        timestamp: Date.now(),
        habitants: 700000,
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Bas%C3%ADlica_del_Pilar_ZGZ.jpg/800px-Bas%C3%ADlica_del_Pilar_ZGZ.jpg',
    });

    await Lugar.bulkCreate([
        { name: 'Puerta del Sol', description: 'Kilómetro cero de España', coordinates: { lat: 40.4169, lng: -3.7035 }, timestamp: Date.now(), ciudad_id: madrid.id },
        { name: 'Parque del Retiro', description: 'Pulmón verde del centro', coordinates: { lat: 40.4153, lng: -3.6845 }, timestamp: Date.now(), ciudad_id: madrid.id },
        { name: 'Museo del Prado', description: 'Pinacoteca de referencia mundial', coordinates: { lat: 40.4138, lng: -3.6921 }, timestamp: Date.now(), ciudad_id: madrid.id },

        { name: 'Sagrada Familia', description: 'Basílica de Gaudí', coordinates: { lat: 41.4036, lng: 2.1744 }, timestamp: Date.now(), ciudad_id: barcelona.id },
        { name: 'Park Güell', description: 'Jardín monumental modernista', coordinates: { lat: 41.4145, lng: 2.1527 }, timestamp: Date.now(), ciudad_id: barcelona.id },
        { name: 'La Barceloneta', description: 'Playa urbana icónica', coordinates: { lat: 41.3809, lng: 2.1899 }, timestamp: Date.now(), ciudad_id: barcelona.id },

        { name: 'Basílica del Pilar', description: 'Templo barroco junto al Ebro', coordinates: { lat: 41.6566, lng: -0.8783 }, timestamp: Date.now(), ciudad_id: zaragoza.id },
        { name: 'Aljafería', description: 'Palacio fortificado islámico', coordinates: { lat: 41.6522, lng: -0.8936 }, timestamp: Date.now(), ciudad_id: zaragoza.id },
        { name: 'Parque Grande', description: 'Principal zona verde de la ciudad', coordinates: { lat: 41.6386, lng: -0.8862 }, timestamp: Date.now(), ciudad_id: zaragoza.id },
    ]);

    console.log('Seed completado');
};

module.exports = seed;