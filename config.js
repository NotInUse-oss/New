const firebaseConfig = {
  apiKey: "AIzaSyCQ3Hp8CyTbIcAHVXqExOpOw0Lf0RHrClE",
  authDomain: "linkgen-d6695.firebaseapp.com",
  projectId: "linkgen-d6695",
  storageBucket: "linkgen-d6695.firebasestorage.app",
  messagingSenderId: "86228841135",
  appId: "1:86228841135:web:bf2d423be96f5b50db5a5a",
  measurementId: "G-PLNQ76WWEN"
};

  
  // Initialize Firebase
  firebase.initializeApp(firebaseConfig);
  
  // Initialize Firebase services
  const auth = firebase.auth();
  const db = firebase.firestore();
  db.settings({ timestampsInSnapshots: true });
  
  // Enable Firestore offline persistence
  db.enablePersistence()
    .catch((err) => {
      console.log("Firestore offline persistence not enabled:", err);
    });


// Set auth persistence
auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL)
  .catch((error) => {
    console.error("Error setting auth persistence:", error);
  });