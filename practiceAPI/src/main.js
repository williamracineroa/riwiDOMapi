import { renderLogin } from "./auth/login";

const app = document.getElementById('app');

app.innerHTML = renderLogin();