const app = document.getElementById("app");

function renderPage() {

  const hash = window.location.hash;

  if (hash === "#services") {

    app.innerHTML = `
      <h1>Services</h1>
      <p>We provide web development services.</p>
    `;

  } else if (hash === "#contact") {

    app.innerHTML = `
      <h1>Contact</h1>
      <p>Email: hethveekaa@example.com</p>
    `;

  } else {

    app.innerHTML = `
      <h1>Home</h1>
      <p>Welcome to my SPA website.</p>
    `;
  }
}

window.addEventListener("hashchange", renderPage);

renderPage();