function buscar() {
  let cep = document.querySelector("#cep").value.replace("-", "");
  let logradouro = document.querySelector("#logradouro");
  let bairro = document.querySelector("#bairro");
  let localidade = document.querySelector("#localidade");
  let estado = document.querySelector("#estado");
  if (cep.length !== 8) {
    alert("CEP inválido! Deve conter 8 dígitos.");
    return;
  }
  fetch(`https://viacep.com.br/ws/${cep}/json/`)
    .then((response) => response.json())
    .then((data) => {
      logradouro.value = data.logradouro;
      bairro.value = data.bairro;
      localidade.value = data.localidade;
      estado.value = data.uf;
    });
}
