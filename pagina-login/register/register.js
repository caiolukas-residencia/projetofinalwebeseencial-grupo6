async function registerUser() {

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const name = document.getElementById('name').value;

  if(!email || !password || !name) {
    alert('Preencha todas as informações para se cadastrar.');
    return;
  }

  const user = { email, password, name };

  try {
    const response = await fetch(api, {
      method: "POST",
      headers: {
        "Content-type": "application/json"
      },
      body: JSON.stringify(user)
    });

    if (!response.ok) {
      throw new Error("Erro na API");
    }

    alert('Cadastro realizado com sucesso.');
  }

  catch(e) {
    console.log(e);
    alert('Não foi possível cadastrar os dados.');
  }
}
console.log('esse é o link da api: ', api)