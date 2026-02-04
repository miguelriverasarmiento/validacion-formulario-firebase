import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCCk74WIIncEOmQH3Ai-hN6DUTQdAg6O4s",
  authDomain: "datos-de-formulario-f8df4.firebaseapp.com",
  projectId: "datos-de-formulario-f8df4",
  storageBucket: "datos-de-formulario-f8df4.firebasestorage.app",
  messagingSenderId: "605778594660",
  appId: "1:605778594660:web:b027f211f508d16e240871",
  measurementId: "G-2C10HRNMMW",
};
// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar Firestore
const db = getFirestore(app);

document.getElementById("formulario").addEventListener("submit", (event) => {
  event.preventDefault();

  // Validar compo nombre
  let nombreEntrada = document.getElementById("name");
  let nombreError = document.getElementById("nameError");

  if (nombreEntrada.value.trim() === "") {
    nombreError.textContent = "Por favor, introduce tu nombre";
    nombreError.classList.add("error-message");
  } else {
    nombreError.textContent = "";
    nombreError.classList.remove("error-message");
  }

  // Validar correo electronico
  let emailEntrada = document.getElementById("email");
  let emailError = document.getElementById("emailError");
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailEntrada.value)) {
    emailError.textContent = "Por favor, introduce un email valido";
    emailError.classList.add("error-message");
  } else {
    emailError.textContent = "";
    emailError.classList.remove("error-message");
  }

  // Validar la contraseña
  let contraseñaEntrada = document.getElementById("password");
  let contraseñaError = document.getElementById("passwordError");
  let contrasenaPattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[$@$!%*?&#.$($)$-$_])[A-Za-z\d$@$!%*?&#.$($)$-$_]{8,15}$/;
  if (!contrasenaPattern.test(contraseñaEntrada.value)) {
    contraseñaError.textContent =
      "La contraseña debe tener almenos 8 caracteres, numeros, mayusculas y minusculas y caracteres especiales";
    contraseñaError.classList.add("error-message");
  } else {
    contraseñaError.textContent = "";
    contraseñaError.classList.remove("error-message");
  }
  // Si todos los campos son validos enviar formulario
  if (
    !nombreError.textContent.trim() &&
    !emailError.textContent.trim() &&
    !contraseñaError.textContent.trim()
  ) {
    addDoc(collection(db, "users"), {
      nombre: nombreEntrada.value,
      email: emailEntrada.value,
      password: contraseñaEntrada.value,
    })
      .then((docRef) => {
        console.log("Document written with ID: ", docRef.id);
      })
      .catch((error) => {
        console.error("Error adding document: ", error);
      });

    alert("El formulario se ha enviado con exito");
    document.getElementById("formulario").reset();
  }
});
