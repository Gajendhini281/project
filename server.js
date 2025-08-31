//dependencies
const express=require('express'); // load the express js framework
const bodyParser=require('body-parser'); //middle ware request body -json
const cors=require('cors');//middle ware to allow the cross origin access(front end 4200<->back end 3000)
const mysql=require('mysql2');// node package to connect the mysql db


const app=express();
const port=3000;
app.use(cors()); //defining the cors for the application
app.use(bodyParser.json()) // pareses the json in HTTP request body


//establish connection with the db
const db= mysql.createConnection({
host:'localhost',
database:'msdb',
user:'root',
password:'pass123'

});








//verify the connectivity
db.connect(err=>{
    if(err){
        console.error('connection failed check the db details ',err)
    }
    else{
        console.log('connection is done with the mysql database')
    }
});


//response statement to check the express hitting the db or not
app.listen(port,()=>{console.log('server port is up on 3000')})

app.post('/addlogin', (req, res) => { 
   let{ email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  // Check if email already exists
  const checkSql = 'SELECT * FROM login WHERE email = ?';
  db.query(checkSql, [email], (err, result) => {
    if (err) {
      console.error('Error checking email:', err);
      return res.status(500).json({ error: 'Server error' });
    }

    if (result.length > 0) {
      return res.status(400).json({ success: false, message: 'Email already exists' });
    }

    // Insert new user
    const insertSql = 'INSERT INTO login (email, password) VALUES (?, ?)';
    db.query(insertSql, [email, password], (err, result) => {
      if (err) {
        console.error('Error inserting user:', err);
        return res.status(500).json({ error: 'Server error' });
      }

      return res.status(201).json({ success: true, message: 'User registered successfully' });
    });
  });
});


app.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const sql = 'SELECT * FROM login WHERE email = ?';
  db.query(sql, [email], (err, result) => {
    if (err) {
      console.error('Error querying db:', err);
      return res.status(500).json({ error: 'Server error' });
    }

    if (result.length === 0) {
      return res.json({ success: false, message: 'Email not found' });
    }

    const user = result[0];
    if (user.password === password) {
      return res.json({ success: true, message: 'Login successful' });
    } else {
      return res.json({ success: false, message: 'Incorrect password' });
    }
  });
});




//retrieve by id


app.post('/register', (req, res) => {   // 
  let{ name, email, address, password } = req.body;

  const sql = 'INSERT INTO client (name, email, address, password) VALUES (?, ?, ?, ?)';
  
  db.query(sql, [name, email, address, password], (err, result) => {
    if (err) {
      console.error('Error adding client:', err);
      res.status(500).json({ success: false, error: 'An error occurred' });
    } else {
      console.log('Client successfully inserted');
      res.status(200).json({ success: true, message: 'Client added successfully' });
    }
  });
});




function formatDateForMySQL(datetime) {
  if (!datetime) return null;
  // Replace "T" with space and add seconds
  return datetime.replace("T", " ") + ":00";
}







app.post('/meetings', (req, res) => {
  
  let{id, meetingTopic,numberOfPeople,startTime,phoneNumber,modeOfMeeting } = req.body;
startTime = formatDateForMySQL(startTime);
  const sql = 'INSERT INTO meetingSchedule (id, meetingTopic,numberOfPeople,startTime,phoneNumber,modeOfMeeting) VALUES (?,?,?,?,?,?)';

db.query(sql, [id, meetingTopic, numberOfPeople, startTime, phoneNumber, modeOfMeeting], (err, result) => {
    if (err) {
      console.error('Error adding meeting schedule', err);
      res.status(500).json({ success: false, error: 'An error occurred' });
    } else {
      console.log("Successfully inserted meeting schedule");
      res.status(200).json({ success: true, message: 'Meeting schedule added successfully' });
    }
  });
});



