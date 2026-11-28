var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'VoituresExpress - Accueil' });
});

router.get('/voitures', async function(req, res, next) {
  try {
    const [responseModeles, responseEnergies, responseMarques] = await Promise.all([
      fetch('http://localhost:1337/api/modeles?populate=*'),
      fetch('http://localhost:1337/api/energies'),
      fetch('http://localhost:1337/api/marques')
    ]);

    const [modeles, energies, marques] = await Promise.all([
      responseModeles.json(),
      responseEnergies.json(),
      responseMarques.json()
    ]);

    res.render('voitures', {
      title: 'VoituresExpress - Voitures',
      modeles,
      energies,
      marques
    });

  } catch (error) {
    next(error);
  }
});

router.get('/marques', async function(req, res, next) {
  try {
    const reponse = await fetch('http://localhost:1337/api/marques');
    const marques = await reponse.json();

    res.render('marques', {
      title: 'VoituresExpress - Marques',
      marques
    });

  } catch (error) {
    next(error);
  }
});

router.get('/energies', async function(req, res, next) {
  try {
    const reponse = await fetch('http://localhost:1337/api/energies');
    const energies = await reponse.json();

    res.render('energies', {
      title: 'VoituresExpress - Énergies',
      energies
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;
