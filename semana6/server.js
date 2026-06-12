const express = require('express');

const app = express();
const PORT = 3000;

// Permite recibir datos JSON
app.use(express.json());

// Ruta GET
app.get('/', (req, res) => {
    res.send('Servidor funcionando correctamente');
    });

    // Ruta POST
    app.post('/saludo', (req, res) => {
        const { nombre } = req.body;

            res.json({
                    mensaje: `Hola, ${nombre}`
                        });
                        });

                        // Iniciar servidor
                        app.listen(PORT, () => {
                            console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
                            });curl -X POST http://localhost:3000/datos -H "Content-Type: application/json" -d '{"nombre":"Sofia","curso":"Semana 6"}'
                            