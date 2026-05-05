const api = "https://69f91d41c509a40d3aa2366a.mockapi.io/api/users"

let clientes = [];

function getInfo(key) {
  const getInfos = localStorage.getItem(key);
  const valueParse = JSON.parse(getInfos);
  return valueParse;
};

function saveInfo(key, value) {
  const valueParse = JSON.stringify(value);
  localStorage.setItem(key, valueParse);
};

function deleteInfo(key) {
  localStorage.removeItem(key);
};

async function getData() {

  try {
    const resposta = await fetch(api);

    if(resposta.status !== 200) {
      alert(`Erro ao buscar os dados`);
    }

    const resultado = await resposta.json();
    clientes = resultado;
  }

  catch(error) {
    console.log('Erro ao carregar os dados da API: ', error)
  }
}

getData()
 