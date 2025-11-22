const express = require('express');
const bodyParser = require('body-parser');
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Agent joins the conference
app.post('/twiml/join-agent', (req, res) => {
  const conference = req.query.conference;
  const twiml = `
  <Response>
    <Dial>
      <Conference startConferenceOnEnter="true" endConferenceOnExit="false">${conference}</Conference>
    </Dial>
  </Response>`;
  res.type('text/xml').send(twiml);
});

// Lead joins the conference
app.post('/twiml/join-lead', (req, res) => {
  const conference = req.query.conference;
  const twiml = `
  <Response>
    <Dial>
      <Conference startConferenceOnEnter="true" endConferenceOnExit="true">${conference}</Conference>
    </Dial>
  </Response>`;
  res.type('text/xml').send(twiml);
});

// Recording Callback (optional)
app.post('/twiml/recording-callback', (req, res) => {
  console.log('RecordingCallback:', req.body);
  res.sendStatus(200);
});

app.get('/', (req, res) => {
  res.send('TwiML Server Running');
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Server listening on port ${port}`));
