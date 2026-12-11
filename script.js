
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut, updatePassword } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyCcRokfqGgl8u0DI7HnDhZmFfz8odEGO98",
    authDomain: "amigo-secreto-2026-1d2e7.firebaseapp.com",
    projectId: "amigo-secreto-2026-1d2e7",
    storageBucket: "amigo-secreto-2026-1d2e7.firebasestorage.app",
    messagingSenderId: "1009666328270",
    appId: "1:1009666328270:web:37a0f8ba6b4e1db1c8f29f"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
const db = getFirestore(app);
// Neve e brilhos de Natal

const snow = document.getElementById("snow");

for (let i = 0; i < 60; i++) {
    const flake = document.createElement("div");

    flake.classList.add("snowflake");

    const symbols = ["❄", "✦", "❅", "✧"];

    flake.innerText =
        symbols[Math.floor(Math.random() * symbols.length)];

    flake.style.left = Math.random() * 100 + "%";

    flake.style.fontSize =
        Math.random() * 15 + 8 + "px";

    flake.style.animationDuration =
        Math.random() * 7 + 5 + "s";

    flake.style.animationDelay =
        Math.random() * -12 + "s";

    flake.style.opacity =
        Math.random() * 0.7 + 0.3;

    snow.appendChild(flake);
}


// Revelar amigo secreto

const botao = document.getElementById("sortear");
const resultado = document.getElementById("resultado");

botao.addEventListener("click", async () => {

    const nome = document.getElementById("nome").value;
    const codigo = document.getElementById("codigo").value;

    resultado.hidden = true;

    if (nome === "") {
        alert("Selecione seu nome!");
        return;
    }

    if (codigo === "") {
        alert("Digite seu código secreto!");
        return;
    }

    const email = nome.toLowerCase() + "@example.com";

    botao.disabled = true;
    botao.innerText = "Abrindo seu presente...";

    try {

        const login = await signInWithEmailAndPassword(
            auth, email, codigo
        );

        const referencia = doc(
            db, "sorteios", login.user.uid
        );

        const documento = await getDoc(referencia);

        if (documento.exists()) {

            resultado.innerText =
                "Você tirou: " + documento.data().sorteado + " 🎀";

            resultado.hidden = false;

        } else {

            alert("O sorteio ainda não foi realizado!");

        }

    } catch (erro) {

        alert("Não foi possível acessar. Confira seu código ou conexão.");

        console.error(erro);

    } finally {

        await signOut(auth).catch(console.error);

        document.getElementById("codigo").value = "";

        botao.disabled = false;
        botao.innerText = "Revelar meu amigo secreto";

    }

});

const primeiroAcesso = document.getElementById("primeiroAcesso");
const trocaSenha = document.getElementById("trocaSenha");

primeiroAcesso.addEventListener("click", () => {
    trocaSenha.hidden = !trocaSenha.hidden;
});

const salvarSenha = document.getElementById("salvarSenha");

salvarSenha.addEventListener("click", async () => {

    const nome = document.getElementById("nome").value;
    const codigo = document.getElementById("codigo").value;
    const novaSenha = document.getElementById("novaSenha").value;
    const confirmarSenha = document.getElementById("confirmarSenha").value;

    if (nome === "") {
        alert("Selecione seu nome!");
        return;
    }

    if (codigo === "") {
        alert("Digite seu código inicial!");
        return;
    }

    if (novaSenha.length < 6) {
        alert("A senha precisa ter pelo menos 6 caracteres!");
        return;
    }

    if (novaSenha !== confirmarSenha) {
        alert("As senhas não coincidem!");
        return;
    }

    if (novaSenha === codigo) {
        alert("Escolha uma senha diferente da atual!");
        return;
    }

    const email = nome.toLowerCase() + "@example.com";

    salvarSenha.disabled = true;
    botao.disabled = true;

    try {

        const login = await signInWithEmailAndPassword(
            auth, email, codigo
        );

        await updatePassword(login.user, novaSenha);

        alert("Seu código secreto foi salvo com sucesso!");

        trocaSenha.hidden = true;

    } catch (erro) {

        alert("Não foi possível alterar a senha. Confira seu código inicial.");
        console.error(erro);

    } finally {

        await signOut(auth).catch(console.error);

        document.getElementById("codigo").value = "";
        document.getElementById("novaSenha").value = "";
        document.getElementById("confirmarSenha").value = "";

        salvarSenha.disabled = false;
        botao.disabled = false;
    }

});
