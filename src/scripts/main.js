const form = document.getElementById('form-cadastro');
const contato = [];
const codDdd = [];
const telefone = [];


let linhas = '';

form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    adicionaLinha();
    atualizaAgenda();
    
})

function adicionaLinha(){
    const nome = document.getElementById('nome-contato');
    const ddd = document.getElementById('DDD');
    const fone = document.getElementById('telefone-contato');
    
    if (contato.includes(nome.value)) {
        alert(`O contato ${nome.value}já existe`);
    } else {
        contato.push(nome.value);
        codDdd.push(ddd.value);
        telefone.push(fone.value);
        
        let linha = '<tr>';
        linha += `<td>${nome.value}</td>`;
        linha += `<td>${ddd.value}</td>`;
        linha += `<td>${fone.value}</td>`;
        linha += '<tr>';
        
        linhas += linha;
    }
    
    nome.value = '';
    ddd.value = '';
    fone.value = '';
}

function atualizaAgenda() {
    const corpotabela = document.querySelector('tbody');
    corpotabela.innerHTML = linhas;
}


