
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut, updatePassword } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";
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
const trocaSenha = document.getElementById("trocaSenha");
const primeiroAcesso = document.getElementById("primeiroAcesso");
const salvarSenha = document.getElementById("salvarSenha");

primeiroAcesso.hidden = true;

botao.addEventListener("click", async () => {

    const nome = document.getElementById("nome").value;
    const codigo = document.getElementById("codigo").value;

    resultado.hidden = true;
    trocaSenha.hidden = true;
    document.getElementById("areaRevelar").hidden = true;

    if (!nome || !codigo) {
        alert("Selecione seu nome e digite seu código!");
        return;
    }

    const email = nome.toLowerCase() + "@example.com";

    botao.disabled = true;

    try {

        const login = await signInWithEmailAndPassword(
            auth, email, codigo
        );

        const senhaRef = doc(db, "senhas", login.user.uid);
        const senhaDoc = await getDoc(senhaRef);

        if (!senhaDoc.exists() || !senhaDoc.data().alterada) {

            trocaSenha.hidden = false;

            alert("Primeiro acesso! Crie seu novo código secreto.");

            return;
        }

       document.getElementById("boasVindas").innerText =
    "Olá, " + nome + "! 🎄";

document.getElementById("areaRevelar").hidden = false;
document.getElementById("areaLogin").hidden = true;
resultado.hidden = true;

    } catch (erro) {

        alert("Confira seu código secreto ou conexão.");
        console.error(erro);

    } finally {

  if (document.getElementById("areaRevelar").hidden) {
    await signOut(auth).catch(console.error);
}

        if (trocaSenha.hidden) {
            document.getElementById("codigo").value = "";
        }

        botao.disabled = false;
        botao.innerText = "Entrar";

    }

});

salvarSenha.addEventListener("click", async () => {

    const nome = document.getElementById("nome").value;
    const codigo = document.getElementById("codigo").value;
    const novaSenha = document.getElementById("novaSenha").value;
    const confirmarSenha = document.getElementById("confirmarSenha").value;

    if (!nome || !codigo) {
        alert("Informe seu nome e código inicial!");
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

        await setDoc(
            doc(db, "senhas", login.user.uid),
            { alterada: true }
        );

        alert("Novo código salvo! Entre com sua nova senha.");

        trocaSenha.hidden = true;

        document.getElementById("codigo").value = "";
        document.getElementById("novaSenha").value = "";
        document.getElementById("confirmarSenha").value = "";

    } catch (erro) {

        alert("Não foi possível concluir a alteração. Se a senha já mudou, tente entrar com a nova.");
        console.error(erro);

    } finally {

        await signOut(auth).catch(console.error);

        salvarSenha.disabled = false;
        botao.disabled = false;

    }

});

document.getElementById("revelar").addEventListener("click", async () => {

    const usuario = auth.currentUser;

    if (!usuario) {
        alert("Entre novamente com sua senha!");
        return;
    }

    try {

        const referencia = doc(db, "sorteios", usuario.uid);
        const documento = await getDoc(referencia);

        if (documento.exists()) {

            resultado.innerText =
                "Você tirou: " + documento.data().sorteado + " 💗";

            resultado.hidden = false;

            document.getElementById("revelar").hidden = true;

        } else {
            alert("O sorteio ainda não foi realizado!");
        }

    } catch (erro) {
        alert("Não foi possível revelar.");
        console.error(erro);
    } finally {
        await signOut(auth).catch(console.error);
    }

});
document.getElementById("sair").addEventListener("click", async () => {

    await signOut(auth);

    document.getElementById("areaLogin").hidden = false;
    document.getElementById("areaRevelar").hidden = true;
    document.getElementById("revelar").hidden = false;
    document.getElementById("trocaSenha").hidden = true;

    resultado.hidden = true;
    resultado.innerText = "";

    document.getElementById("nome").value = "";
    document.getElementById("codigo").value = "";

});