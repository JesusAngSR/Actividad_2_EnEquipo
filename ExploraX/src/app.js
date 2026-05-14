const express = require('express');
const path = require('path');

const app = express();

app.set('view engine', 'ejs');

app.set(
    'views',
    path.join(__dirname, 'view')
);


app.use(express.urlencoded({ extended: true }));

app.use(
    express.static(
        path.join(__dirname, 'public')
    )
);


const destinos = [
    {
        nombre: 'Torres del Paine',
        precio: '$1500',
        dificultad: 'Alta',
        imagen: '/imgs/destiny/destiny_1.jpg'
    },
    {
        nombre: 'Machu Picchu',
        precio: '$1200',
        dificultad: 'Media',
        imagen: '/imgs/destiny/destiny_2.jpg'
    },
    {
        nombre: 'Maldivas',
        precio: '$2000',
        dificultad: 'Fácil',
        imagen: '/imgs/destiny/destiny_3.jpg'
    }
];


app.get('/', (req, res) => {

    res.render('pages/inicio');

});


app.get('/destinos', (req, res) => {

    res.render(
        'pages/destinos',
        { destinos }
    );

});


app.get('/contacto', (req, res) => {

    res.render(
        'pages/contacto',
        { destinos }
    );

});


app.post('/reservar', (req, res) => {

    console.log('Nueva reserva');

    console.log(req.body);

    res.render('pages/gracias');

});

module.exports = app;
