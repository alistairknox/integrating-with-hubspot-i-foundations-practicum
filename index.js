require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// * Please DO NOT INCLUDE the private app access token in your repo. Don't do this practicum in your normal account.
const PRIVATE_APP_ACCESS = process.env.PRIVATE_APP_ACCESS;
const OBJECT_ID = '2-2572964';
const headers = {
    Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
    'Content-Type': 'application/json'
};

 


app.get('/contacts', async (req, res) => {
    const contacts = 'https://api.hubapi.com/crm/v3/objects/${2-257209641}?properties=Name,hair,charisma';
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    }
    try {
        const resp = await axios.get(contacts, { headers });
        const data = resp.data.results;
        res.render('contacts', { title: 'Contacts | Integrating with HubSpot Practicum', data });      
    } catch (error) {
        console.error(error.response ? error.response.data : error.message);
        res.send('Something went wrong while fetching contacts.');
    }
});

app.get('/update-cobj',(req, res) => {
    res.render('updates', { 
        title: 'Update Custom Object | Integrating with HubSpot Practicum'
     });
});

app.post('/update-cobj', async (req, res) => {
    const newRecord = { 
        properties: {
            Name: req.body.name,
            hair: req.body.hair,
            charisma: req.body.charisma
        }
    };
    try {
        await axios.post(`https://api.hubapi.com/crm/v3/objects/${OBJECT_ID}`, newRecord, { headers });
        res.redirect('/contacts');
    } catch (error) {
        console.error(error.response ? error.response.data : error.message);
        res.send('Something went wrong while updating the custom object.');
    }
});


// * Localhost
app.listen(3000, () => console.log('Listening on http://localhost:3000'));