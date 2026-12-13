# Central de Utilidades

Projeto Integrador de Programação Web I — Isabeli Azevedo.

## Como executar

Abra `index.html` no navegador e clique em **Abrir menu de ferramentas**. Selecione uma opção de 1 a 4. As entradas usam `prompt()` e os resultados usam `alert()`. A opção 0 ou Cancelar fecha o menu. Cancelar durante uma ferramenta retorna ao menu.

Digite valores sem separador de milhar. São aceitos decimais com vírgula ou ponto. Entradas vazias, textos, números negativos, percentuais de desconto acima de 100, despesas iguais a zero e quantidades fracionárias ou menores que 1 são rejeitados com orientação.

## Ferramentas

- Descontos — preço original, percentual, economia e preço final.
- Parcelas — total e valor por parcela sem juros.
- Investimentos — saldo calculado com `for`, rendimento mensal constante e aporte ao final de cada mês. Mostra saldo final, total investido e rendimento.
- Despesas — cadastra descrição e valor positivo em um array de objetos. Após cada cadastro, informe S para continuar ou N para encerrar. Mostra as despesas individualmente, o total, a quantidade de pessoas e o valor por pessoa.

O menu utiliza `switch`. A validação usa `if...else`, operadores lógicos e comparações. As funções recebem parâmetros e retornam os resultados dos cálculos. Valores monetários são apresentados em reais com duas casas decimais. Divisões são exibidas arredondadas para centavos.

## Arquivos

- `index.html` — apresentação e acesso ao menu.
- `style.css` — folha de estilos externa.
- `script.js` — validação, menu e quatro ferramentas.
- `esboco.html` — esboço digital estático com os campos e áreas de resultados das quatro ferramentas.

## Etapa 2 — Arrays, Objetos e Funções

O Divisor de Despesas usa um array local de objetos com as propriedades `descricao` e `valor`. As funções `calcularTotalDespesas` e `detalharDespesas` percorrem a coleção para calcular e apresentar os dados. As entradas e os resultados utilizam `prompt()` e `alert()`. Cancelar interrompe a operação atual e retorna ao menu. Cada execução inicia uma nova lista de despesas.

Exemplo: Mercado de R$ 100,50 e Transporte de R$ 49,50, divididos entre três pessoas, resultam em R$ 150,00 no total e R$ 50,00 por pessoa.

O histórico do Git preserva o desenvolvimento da Etapa 1. Este commit corresponde à Etapa 2.

A simulação aceita de 1 a 1200 meses (100 anos), para manter a execução do laço rápida no navegador.
