document.querySelector('#calculate').addEventListener('click',()=>{
    const valorInicial = document.querySelector('#value').value
    const taxaJuros = (document.querySelector('#fee').value) / 100
    const tempoInvestido = document.querySelector('#tempo').value

    const resultado = valorInicial * (1 + taxaJuros) ** tempoInvestido

    document.querySelector('#total').innerHTML = `R$ ${resultado.toFixed(2).replace('.',',')}`
    

})
