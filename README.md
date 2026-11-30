# Central de Utilidades

Projeto Integrador de Programação Web I — Isabeli Azevedo.

## Etapa 1 — Fundamentos de JavaScript

Abra `index.html` no navegador e clique em **Abrir menu de ferramentas**. Selecione uma opção de 1 a 4. As entradas usam `prompt()` e os resultados usam `alert()`. A opção 0 ou Cancelar fecha o menu. Cancelar durante uma ferramenta retorna ao menu.

Digite valores sem separador de milhar. São aceitos decimais com vírgula ou ponto. Entradas vazias, textos, números negativos, percentuais de desconto acima de 100 e quantidades fracionárias ou menores que 1 são rejeitados com orientação.

## Ferramentas

- Descontos — preço original, percentual, economia e preço final.
- Parcelas — total e valor por parcela sem juros.
- Investimentos — saldo calculado com `for`, rendimento mensal constante e aporte ao final de cada mês. Mostra saldo final, total investido e rendimento.
- Despesas — acumula valores com `do...while` até receber zero e divide o total pela quantidade de pessoas.

O menu utiliza `switch`. A validação usa `if...else`, operadores lógicos e comparações. As funções recebem parâmetros e retornam os resultados dos cálculos. Valores monetários são apresentados em reais com duas casas decimais. Divisões são exibidas arredondadas para centavos.

## Arquivos

- `index.html` — apresentação e acesso ao menu.
- `style.css` — folha de estilos externa.
- `script.js` — validação, menu e quatro ferramentas.
- `esboco.html` — esboço digital estático com os campos e áreas de resultados das quatro ferramentas.

O desenvolvimento deste commit corresponde à Etapa 1.

A simulação aceita de 1 a 1200 meses (100 anos), para manter a execução do laço rápida no navegador.
