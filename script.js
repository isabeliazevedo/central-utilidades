"use strict";

const LIMITE_MESES = 1200;

// Aceita decimais com vírgula ou ponto e permite cancelar qualquer entrada.
function lerNumero(mensagem, minimo, maximo = Number.MAX_VALUE, inteiro = false) {
    let valor;
    do {
        const entrada = prompt(mensagem);
        if (entrada === null) {
            return null;
        }

        const texto = entrada.trim();
        valor = Number(texto.replace(",", "."));
        const formatoValido = /^\d+(?:[.,]\d+)?$/.test(texto);
        const inteiroValido = !inteiro || Number.isSafeInteger(valor);

        if (formatoValido && Number.isFinite(valor) && inteiroValido && valor >= minimo && valor <= maximo) {
            return valor;
        } else {
            let orientacao = "Informe um número válido a partir de " + minimo + ".";
            if (inteiro) {
                orientacao += " Use um número inteiro.";
            }
            if (maximo !== Number.MAX_VALUE) {
                orientacao += " O máximo permitido é " + maximo + ".";
            }
            alert(orientacao + "\nUse vírgula ou ponto nos decimais, sem separador de milhar.");
        }
    } while (true);
}

function moeda(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function calcularPrecoFinal(precoOriginal, percentual) {
    return precoOriginal - precoOriginal * (percentual / 100);
}

function executarDescontos() {
    const preco = lerNumero("Qual é o preço original do produto?", 0);
    if (preco === null) return;
    const desconto = lerNumero("Qual é o percentual de desconto (0 a 100)?", 0, 100);
    if (desconto === null) return;

    const precoFinal = calcularPrecoFinal(preco, desconto);
    const economia = preco - precoFinal;
    alert("Calculadora de descontos\n\nPreço original: " + moeda(preco)
        + "\nDesconto: " + desconto + "%"
        + "\nValor economizado: " + moeda(economia)
        + "\nPreço final: " + moeda(precoFinal));
}

function calcularParcela(total, quantidade) {
    return total / quantidade;
}

function executarParcelas() {
    const total = lerNumero("Qual é o valor total da compra?", 0);
    if (total === null) return;
    const quantidade = lerNumero("Em quantas parcelas? Informe um inteiro maior que zero.", 1, Number.MAX_SAFE_INTEGER, true);
    if (quantidade === null) return;

    alert("Calculadora de parcelas\n\nValor total: " + moeda(total)
        + "\nQuantidade de parcelas: " + quantidade
        + "\nValor de cada parcela sem juros: " + moeda(calcularParcela(total, quantidade)));
}

function calcularSaldo(inicial, aporte, taxaMensal, meses) {
    let saldo = inicial;
    for (let mes = 1; mes <= meses; mes++) {
        // Primeiro aplica o rendimento, depois acrescenta o aporte do mês.
        saldo = saldo + saldo * (taxaMensal / 100) + aporte;
        if (!Number.isFinite(saldo)) {
            return NaN;
        }
    }
    return saldo;
}

function executarInvestimentos() {
    const inicial = lerNumero("Qual é o valor inicial do investimento?", 0);
    if (inicial === null) return;
    const aporte = lerNumero("Qual é o valor do aporte mensal?", 0);
    if (aporte === null) return;
    const taxa = lerNumero("Qual é a taxa de rendimento mensal em percentual?", 0);
    if (taxa === null) return;
    const meses = lerNumero("Por quantos meses? Informe um inteiro de 1 a " + LIMITE_MESES + ".", 1, LIMITE_MESES, true);
    if (meses === null) return;

    const saldo = calcularSaldo(inicial, aporte, taxa, meses);
    const investido = inicial + aporte * meses;
    if (!Number.isFinite(saldo) || !Number.isFinite(investido)) {
        alert("Os valores ultrapassaram o limite numérico. Tente valores menores.");
    } else {
        alert("Simulador de investimentos\n\nSaldo final: " + moeda(saldo)
            + "\nTotal investido: " + moeda(investido)
            + "\nRendimento obtido: " + moeda(saldo - investido)
            + "\nAportes realizados ao final de cada mês.");
    }
}

function dividirDespesas(total, pessoas) {
    return total / pessoas;
}

function lerDescricao() {
    do {
        const entrada = prompt("Qual é a descrição da despesa?");
        if (entrada === null) return null;
        const descricao = entrada.trim();
        if (descricao.length > 0) {
            return descricao;
        }
        alert("Informe uma descrição para identificar a despesa.");
    } while (true);
}

function desejaAdicionarDespesa() {
    do {
        const entrada = prompt("Deseja adicionar outra despesa? Digite S para sim ou N para não.");
        if (entrada === null) return null;
        const resposta = entrada.trim().toLowerCase();
        if (resposta === "s" || resposta === "sim") return true;
        if (resposta === "n" || resposta === "não" || resposta === "nao") return false;
        alert("Resposta inválida. Digite S ou N.");
    } while (true);
}

function calcularTotalDespesas(despesas) {
    let total = 0;
    for (const despesa of despesas) {
        total += despesa.valor;
    }
    return total;
}

function detalharDespesas(despesas) {
    let detalhes = "";
    for (let indice = 0; indice < despesas.length; indice++) {
        const despesa = despesas[indice];
        detalhes += (indice + 1) + ". " + despesa.descricao + " — " + moeda(despesa.valor) + "\n";
    }
    return detalhes;
}

function executarDespesas() {
    const despesas = [];
    let continuar;
    do {
        const descricao = lerDescricao();
        if (descricao === null) return;
        // Uma despesa precisa ter valor positivo.
        let valor;
        do {
            valor = lerNumero("Qual é o valor de " + descricao + "? Informe um valor maior que zero.", 0);
            if (valor === null) return;
            if (valor === 0) alert("A despesa deve ter valor maior que zero.");
        } while (valor === 0);
        despesas.push({ descricao: descricao, valor: valor });

        if (!Number.isFinite(calcularTotalDespesas(despesas))) {
            alert("O total ultrapassou o limite numérico. Reinicie com valores menores.");
            return;
        }
        continuar = desejaAdicionarDespesa();
        if (continuar === null) return;
    } while (continuar);

    const pessoas = lerNumero("Quantas pessoas participarão da divisão? Informe um inteiro maior que zero.", 1, Number.MAX_SAFE_INTEGER, true);
    if (pessoas === null) return;
    const total = calcularTotalDespesas(despesas);
    alert("Divisor de despesas\n\nDespesas cadastradas\n" + detalharDespesas(despesas)
        + "\nTotal das despesas: " + moeda(total)
        + "\nQuantidade de pessoas: " + pessoas
        + "\nValor por pessoa: " + moeda(dividirDespesas(total, pessoas)));
}

function iniciarCentral() {
    let opcao;
    do {
        opcao = prompt("CENTRAL DE UTILIDADES\n\n1 - Calculadora de descontos\n2 - Calculadora de parcelas\n3 - Simulador de investimentos\n4 - Divisor de despesas\n0 - Sair\n\nEscolha uma opção:");
        if (opcao === null) return;

        switch (opcao.trim()) {
            case "1":
                executarDescontos();
                break;
            case "2":
                executarParcelas();
                break;
            case "3":
                executarInvestimentos();
                break;
            case "4":
                executarDespesas();
                break;
            case "0":
                return;
            default:
                alert("Opção inválida. Escolha uma opção de 0 a 4.");
        }
    } while (true);
}
