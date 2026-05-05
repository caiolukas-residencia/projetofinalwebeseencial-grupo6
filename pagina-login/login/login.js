async function login() {
  await getData();

  const valueEmail = document.getElementById("email").value;
  const valuePassword = document.getElementById("password").value;

  if(!valueEmail || !valuePassword) {
    alert('Preencha todas as informações para realizar o login!!');
  };

  const cliente = clientes.find(cliente => cliente.email === valueEmail && cliente.password === valuePassword);

  if(cliente){
    saveInfo('infoUser', cliente);
    alert("Login realizado com sucesso.")

    // levar para Home e mostrar seu nome
    
  } else {
    alert('Login invalido');
  }
};
console.log('esse é o link da api: ', api)