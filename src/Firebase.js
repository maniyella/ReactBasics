import firebase from 'firebase';
const firebaseConfig = {
  apiKey: "AIzaSyDALA_F3jiHdbdx0wk9WiWyf1PwJtNyp24",
  authDomain: "reactbasics-a9b9c.firebaseapp.com",
  databaseURL: "https://reactbasics-a9b9c-default-rtdb.firebaseio.com",
  projectId: "reactbasics-a9b9c",
  storageBucket: "reactbasics-a9b9c.firebasestorage.app",
  messagingSenderId: "307154628214",
  appId: "1:307154628214:web:39882b357f91c4c019b957",
  measurementId: "G-PB47SCPF28"
};

// Initialize Firebase
var firebaseDb = firebase.initializeApp(firebaseConfig);
export default firebaseDb.database().ref();