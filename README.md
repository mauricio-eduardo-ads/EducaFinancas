# EducaFinanças

## Acesse a aplicação
🌐 [Clique aqui para acessar o EducaFinanças](https://mauricio-eduardo-ads.github.io/EducaFinancas/)

A aplicação é gratuita e pode ser utilizada diretamente pelo navegador, sem necessidade de instalação ou cadastro.


## Sobre o projeto
O EducaFinanças é uma aplicação web voltada à educação financeira,
à inclusão digital e ao controle de receitas e despesas pessoais.

O projeto busca facilitar a organização financeira por meio de uma
interface simples, intuitiva, responsiva e educativa, permitindo que
os usuários compreendam melhor seus hábitos financeiros.

## Contexto acadêmico
Projeto desenvolvido para a disciplina de Atividade Extensionista II
do curso de Análise e Desenvolvimento de Sistemas da UNINTER.

- Instituição: Centro Universitário Internacional — UNINTER
- Curso: Análise e Desenvolvimento de Sistemas
- Disciplina: Atividade Extensionista II
- Desenvolvedor: Maurício Eduardo Santos
- Ano: 2026

## Objetivo geral
Promover a educação financeira e a inclusão digital por meio de uma
ferramenta tecnológica que auxilie a comunidade na organização,
no acompanhamento e na compreensão de suas finanças pessoais.

## Objetivos específicos
- Incentivar o registro de receitas e despesas.
- Facilitar o acompanhamento do orçamento pessoal.
- Auxiliar na identificação das principais categorias de gastos.
- Estimular hábitos de planejamento financeiro.
- Disponibilizar uma ferramenta educativa de fácil utilização.
- Incentivar o uso da tecnologia na organização financeira.

## Público-alvo
Pessoas interessadas em desenvolver hábitos de organização financeira,
especialmente aquelas que possuem pouca experiência com ferramentas
digitais de controle financeiro.

## Funcionalidades
- Cadastro de receitas e despesas.
- Classificação das movimentações por categoria.
- Registro da data de cada movimentação.
- Cálculo automático do saldo financeiro.
- Totalização de receitas e despesas.
- Cores dinâmicas para o saldo financeiro.
- Indicador de comprometimento da renda.
- Percentual de renda restante.
- Orientações financeiras automáticas.
- Gráfico de despesas por categoria.
- Identificação da maior categoria de gastos.
- Histórico de movimentações.
- Filtro por mês.
- Filtro por tipo de movimentação.
- Exclusão de registros.
- Exportação de movimentações em formato CSV.
- Armazenamento local no navegador.
- Dicas de educação financeira.
- Interface responsiva.

## Tecnologias utilizadas
| Tecnologia | Finalidade |
|---|---|
| HTML5 | Estrutura e conteúdo da aplicação |
| CSS3 | Estilização e responsividade |
| JavaScript | Lógica e interatividade |
| LocalStorage | Armazenamento local dos registros |
| CSV | Exportação de movimentações |
| Visual Studio Code | Ambiente de desenvolvimento |

A aplicação foi desenvolvida utilizando tecnologias web nativas,
sem a necessidade de frameworks JavaScript ou banco de dados online.

## Estrutura do projeto
```text
EducaFinancas/
├── index.html
├── style.css
├── script.js
└── README.md
```

### Descrição dos arquivos
- `index.html`: estrutura, formulário, indicadores e conteúdo educativo.
- `style.css`: identidade visual, layout, responsividade e acessibilidade.
- `script.js`: validações, cálculos, filtros, gráficos, armazenamento
  local e exportação CSV.
- `README.md`: documentação geral do projeto.

## Como executar
1. Baixe ou obtenha os arquivos do projeto.
2. Abra a pasta `EducaFinancas` no Visual Studio Code.
3. Abra o arquivo `index.html` diretamente no navegador ou utilize
   a extensão Live Server.
4. Cadastre movimentações fictícias para testar as funcionalidades.

Não é necessário instalar um banco de dados ou dependências adicionais.

## Como utilizar
1. Informe a descrição da movimentação.
2. Digite o valor.
3. Selecione o tipo: receita ou despesa.
4. Escolha uma categoria.
5. Informe a data.
6. Clique em Adicionar movimentação.
7. Acompanhe os indicadores e o histórico financeiro.
8. Utilize os filtros para consultar períodos específicos.
9. Exporte os registros em CSV, quando necessário.

## Indicadores financeiros

### Saldo financeiro
Saldo = Total de receitas - Total de despesas

### Comprometimento da renda
Comprometimento = (Total de despesas / Total de receitas) × 100

### Percentual de renda restante
Renda restante = 100 - Comprometimento da renda

### Classificação visual
| Comprometimento | Cor | Interpretação educativa |
|---|---|---|
| Abaixo de 70% | Verde | Menor comprometimento da renda |
| De 70% a 100% | Laranja | Atenção ao orçamento |
| Acima de 100% | Vermelho | Despesas superiores às receitas |

Esses limites são critérios educativos adotados pelo projeto,
não constituindo uma regra financeira universal.

Quando não existem receitas cadastradas, os percentuais
são apresentados como não calculáveis.

## Educação financeira
Além do controle de movimentações, o EducaFinanças apresenta
orientações relacionadas a:

- Registro de gastos.
- Planejamento do orçamento.
- Organização de prioridades.
- Consumo consciente.
- Formação de reservas financeiras.
- Revisão periódica das despesas.

## Privacidade e segurança
- Os registros são armazenados no localStorage do navegador.
- A aplicação não envia os lançamentos financeiros para um servidor.
- Não existe integração com instituições bancárias.
- Não existe sistema de autenticação de usuários.
- Os dados não são sincronizados entre dispositivos.
- A limpeza dos dados do navegador pode excluir os registros.
- Recomenda-se utilizar dados fictícios durante os testes.
- Não devem ser inseridos dados bancários ou informações pessoais
  sensíveis.

## Limitações
O EducaFinanças é um protótipo acadêmico e educacional.

Atualmente, a aplicação não possui:
- Sistema de login.
- Banco de dados online.
- Sincronização entre dispositivos.
- Integração bancária.
- Recuperação automática de registros excluídos.
- Consultoria financeira personalizada.

As orientações apresentadas possuem finalidade exclusivamente
educativa.

## Histórico de versões
### Versão 1
- Desenvolvimento da interface inicial.
- Cadastro de receitas e despesas.
- Cálculo do saldo financeiro.
- Histórico de movimentações.
- Gráfico de despesas.
- Armazenamento local.
- Dicas de educação financeira.
- Implementação do filtro por mês.
- Implementação do filtro por tipo.
- Exportação de movimentações em CSV.
- Melhorias visuais no gráfico.
- Percentuais de despesas por categoria.
- Análise automática da maior categoria de gastos.
- Cores dinâmicas do saldo.
- Indicador de comprometimento da renda.
- Percentual de renda restante.
- Orientações financeiras automáticas.
- Melhorias de acessibilidade e responsividade.
- Revisão e documentação do código-fonte.

## Próximas etapas
- Validação completa das funcionalidades.
- Publicação da aplicação na internet.
- Divulgação do projeto à comunidade.
- Coleta de avaliações dos participantes.
- Análise dos feedbacks recebidos.
- Documentação dos resultados da atividade extensionista.

## Contribuição social
O projeto busca aproximar a tecnologia das necessidades cotidianas
da comunidade, incentivando a autonomia digital, a organização
financeira e a tomada de decisões mais conscientes.

Os resultados da aplicação junto à comunidade serão avaliados
após sua divulgação e a coleta de feedbacks dos participantes.

## Autor
**Maurício Eduardo Santos**
Acadêmico de Análise e Desenvolvimento de Sistemas — UNINTER.
Projeto desenvolvido para fins acadêmicos, educacionais
e extensionistas.
---
EducaFinanças — Organize hoje. Planeje melhor amanhã.
