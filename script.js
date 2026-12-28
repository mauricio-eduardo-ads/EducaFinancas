// Chave utilizada para identificar os dados no localStorage.
const STORAGE_KEY = "educafinancas-transactions";

// Referências aos elementos da interface.
const form = document.querySelector("#transaction-form");
const descriptionInput = document.querySelector("#description");
const amountInput = document.querySelector("#amount");
const typeInput = document.querySelector("#type");
const categoryInput = document.querySelector("#category");
const dateInput = document.querySelector("#date");
const filterInput = document.querySelector("#filter-type");
const monthFilterInput = document.querySelector("#filter-month");
const exportCsvButton = document.querySelector("#export-csv");
const listElement = document.querySelector("#transaction-list");
const messageElement = document.querySelector("#form-message");

let storageReadFailed = false;
let transactions = loadTransactions();

dateInput.value = getLocalDate();

// Retorna a data do dispositivo, sem conversão para UTC.
function getLocalDate() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

// Valida a estrutura dos registros recuperados do navegador.
function isValidTransaction(item) {
  return item && typeof item.id === "string" &&
    typeof item.description === "string" && typeof item.category === "string" &&
    ["income", "expense"].includes(item.type) &&
    Number.isFinite(item.amount) && item.amount > 0 &&
    Number.isSafeInteger(Math.round(item.amount * 100)) &&
    typeof item.date === "string" && /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(item.date) &&
    Number.isFinite(item.createdAt);
}

// Recupera os lançamentos persistidos localmente.
function loadTransactions() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    if (!Array.isArray(parsed) || !parsed.every(isValidTransaction)) {
      throw new Error("Registros armazenados inválidos.");
    }
    return parsed;
  } catch (error) {
    console.error("Não foi possível carregar os lançamentos:", error);
    storageReadFailed = true;
    messageElement.textContent = "Não foi possível ler os dados locais. Novas alterações foram bloqueadas para proteger os registros existentes.";
    return [];
  }
}

// Persiste a nova lista antes de alterar os registros em memória.
function saveTransactions(nextTransactions) {
  try {
    if (storageReadFailed) throw new Error("Leitura inicial indisponível.");
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextTransactions));
    transactions = nextTransactions;
    return true;
  } catch (error) {
    console.error("Não foi possível salvar os lançamentos:", error);
    messageElement.textContent = "Não foi possível salvar. Verifique o armazenamento do navegador.";
    return false;
  }
}

// Formata valores monetários em reais.
function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(value);
}

// Converte a data ISO para o formato brasileiro.
function formatDate(dateString) {
  const [year, month, day] = dateString.split("-");
  return `${day}/${month}/${year}`;
}

// Calcula os indicadores e exibe orientações educativas; os limites são ilustrativos.
function updateFinancialHealth(income, expenses) {
  const percentageElement = document.querySelector("#income-percentage");
  const remainingElement = document.querySelector("#remaining-percentage");
  const incomeBar = document.querySelector("#income-bar");
  const message = document.querySelector("#financial-message");

  if (income <= 0) {
    percentageElement.textContent = "Não calculável";
    remainingElement.textContent = "Não calculável";
    incomeBar.style.width = "0%";

    message.textContent = expenses > 0
      ? "Você possui despesas, mas ainda não cadastrou receitas neste período."
      : "Cadastre suas movimentações para acompanhar sua situação financeira.";

    return;
  }

  const percentage = (expenses / income) * 100;
  const remaining = 100 - percentage;

  percentageElement.textContent =
    percentage.toFixed(1).replace(".", ",") + "%";

  remainingElement.textContent =
    remaining.toFixed(1).replace(".", ",") + "%";

  incomeBar.style.width = Math.min(percentage, 100) + "%";

  if (percentage > 100) {
    incomeBar.style.backgroundColor = "#dc2626";

    message.textContent =
      "Suas despesas superam suas receitas. Revise seus gastos e identifique possíveis economias.";

  } else if (percentage === 100) {
    incomeBar.style.backgroundColor = "#d97706";

    message.textContent =
      "Todas as suas receitas foram utilizadas em despesas. Procure criar espaço para uma reserva financeira.";

  } else if (percentage >= 70) {
    incomeBar.style.backgroundColor = "#d97706";

    message.textContent =
      "Grande parte da sua renda está comprometida. Acompanhe seus gastos e planeje suas próximas despesas.";

  } else {
    incomeBar.style.backgroundColor = "#16a34a";

    message.textContent =
      "Suas receitas superam suas despesas. Considere reservar parte do saldo para emergências e objetivos futuros.";
  }
}

// Soma receitas e despesas em centavos e atualiza os cartões.
function updateSummary(visibleTransactions) {
  const income = visibleTransactions
    .filter(item => item.type === "income")
    .reduce((total, item) => total + Math.round(item.amount * 100), 0) / 100;

  const expenses = visibleTransactions
    .filter(item => item.type === "expense")
    .reduce((total, item) => total + Math.round(item.amount * 100), 0) / 100;

  document.querySelector("#income-total").textContent = formatCurrency(income);
  document.querySelector("#expense-total").textContent = formatCurrency(expenses);
  
  const balance = (Math.round(income * 100) - Math.round(expenses * 100)) / 100;
  const balanceElement = document.querySelector("#balance");

  balanceElement.textContent = formatCurrency(balance);

  balanceElement.classList.remove(
    "balance-positive",
    "balance-negative",
    "balance-neutral"
  );

  if (balance > 0) {
    balanceElement.classList.add("balance-positive");
  } else if (balance < 0) {
    balanceElement.classList.add("balance-negative");
  } else {
    balanceElement.classList.add("balance-neutral");
  }
  
  updateFinancialHealth(income, expenses);
}

// Seleciona os registros do mês escolhido.
function getFilteredTransactions() {
  const selectedMonth = monthFilterInput.value;

  return transactions.filter(item => {
    return selectedMonth === "all" ||
      item.date.slice(0, 7) === selectedMonth;
  });
}

// Reconstrói as opções de mês e preserva a seleção quando possível.
function updateMonthFilter() {
  const selectedMonth = monthFilterInput.value || "all";

  const months = [...new Set(
    transactions.map(item => item.date.slice(0, 7))
  )].sort((a, b) => b.localeCompare(a));

  monthFilterInput.innerHTML =
    '<option value="all">Todos os meses</option>';

  months.forEach(month => {
    const [year, monthNumber] = month.split("-");

    const monthName = new Intl.DateTimeFormat("pt-BR", {
      month: "long",
      year: "numeric"
    }).format(new Date(Number(year), Number(monthNumber) - 1, 1));

    const option = document.createElement("option");
    option.value = month;
    option.textContent =
      monthName.charAt(0).toUpperCase() + monthName.slice(1);

    monthFilterInput.appendChild(option);
  });

  monthFilterInput.value =
    months.includes(selectedMonth) ? selectedMonth : "all";
}

// Aplica o filtro de tipo e apresenta o histórico em ordem decrescente.
function renderTransactions() {
  const filter = filterInput.value;
  const visibleTransactions = getFilteredTransactions()
    .filter(item => filter === "all" || item.type === filter)
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt);

  if (visibleTransactions.length === 0) {
    listElement.innerHTML = `<tr><td colspan="6" class="empty-state">Nenhuma movimentação encontrada.</td></tr>`;
    return;
  }

  listElement.innerHTML = visibleTransactions.map(item => {
    const isIncome = item.type === "income";
    return `
      <tr>
        <td>${escapeHTML(item.description)}</td>
        <td>${escapeHTML(item.category)}</td>
        <td>${escapeHTML(formatDate(item.date))}</td>
        <td>${isIncome ? "Receita" : "Despesa"}</td>
        <td class="align-right ${isIncome ? "amount-income" : "amount-expense"}">
          ${isIncome ? "+" : "−"} ${formatCurrency(item.amount)}
        </td>
        <td><button class="delete-button" type="button" data-id="${escapeHTML(item.id)}" aria-label="Excluir ${escapeHTML(item.description)}" title="Excluir">×</button></td>
      </tr>`;
  }).join("");
}

// Escapa caracteres especiais antes de inserir texto no HTML.
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

// Agrupa despesas por categoria e calcula a participação de cada grupo.
function renderChart(visibleTransactions) {
  const chart = document.querySelector("#chart");
  const legend = document.querySelector("#chart-legend");
  const expenses = visibleTransactions.filter(item => item.type === "expense");

  const totals = Object.create(null);
  expenses.forEach(item => {
    totals[item.category] = (totals[item.category] || 0) + Math.round(item.amount * 100);
  });

  const entries = Object.entries(totals).map(([category, cents]) => [category, cents / 100]).sort((a, b) => b[1] - a[1]);
  const totalExpenses = entries.reduce((sum, entry) => sum + Math.round(entry[1] * 100), 0) / 100;

  if (entries.length === 0) {
    chart.innerHTML = `<p class="empty-state">Adicione despesas para visualizar a distribuição por categoria.</p>`;
    legend.innerHTML = "";
    return;
  }

  const colors = [
    "#2563eb",
  "#16a34a",
  "#f59e0b",
  "#9333ea",
  "#dc2626",
  "#0891b2",
  "#ec4899",
  "#64748b"
];

  chart.innerHTML = entries.map(([category, amount], index) => {    
    const percentage = (amount / totalExpenses) * 100;
    const color = colors[index % colors.length];
    return `
      <div class="chart-row">
        <span>${escapeHTML(category)}</span>
        <div class="chart-track">
          <div class="chart-fill" 
           style="width:${percentage.toFixed(1)}%; background-color:${color}">
          </div>
        </div>
        
        <span class="chart-value">
          ${formatCurrency(amount)}
          <small class="chart-percentage">
            (${percentage.toFixed(1).replace(".", ",")}%)
          </small>
        </span>
      </div>`;
  }).join("");

  const [topCategory, topAmount] = entries[0];
  const topPercentage = (topAmount / totalExpenses) * 100;

  legend.innerHTML = `
    <span class="legend-item">
      <span class="legend-dot"></span>
      Total de despesas: ${formatCurrency(totalExpenses)}
    </span>

    <div class="chart-insight">
      <strong>Maior categoria de gastos</strong>
      <p>
        ${escapeHTML(topCategory)} representa
        ${topPercentage.toFixed(1).replace(".", ",")}%
        das despesas do período, totalizando
        ${formatCurrency(topAmount)}.
      </p>
    </div>
  `;

}

// Exporta os registros filtrados com separador e codificação adequados.
function exportCSV() {
  const filteredTransactions = getFilteredTransactions().filter(
    (item) => filterInput.value === "all" ||
              item.type === filterInput.value
  );

  if (filteredTransactions.length === 0) {
    alert("Não existem movimentações para exportar.");
    return;
  }

  // Neutraliza possíveis fórmulas e escapa aspas nos campos textuais.
  const escapeCSV = (value) => {
    let text = String(value ?? "");

    if (/^[\s]*[=+\-@]/.test(text)) {
      text = "'" + text;
    }

    return '"' + text.replace(/"/g, '""') + '"';
  };

  const headers = "Data;Descrição;Categoria;Tipo;Valor";

  const rows = filteredTransactions.map((item) => {
    return [
      escapeCSV(item.date),
      escapeCSV(item.description),
      escapeCSV(item.category),
      item.type === "income" ? "Receita" : "Despesa",
      Number(item.amount).toFixed(2).replace(".", ",")
    ].join(";");
  });

  const csvContent = "\uFEFF" + [headers, ...rows].join("\r\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "EducaFinancas_movimentacoes.csv";

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Atualiza todas as áreas dependentes do mês selecionado.
function renderApp() {
  updateMonthFilter();
  const visibleTransactions = getFilteredTransactions();
  updateSummary(visibleTransactions);
  renderTransactions();
  renderChart(visibleTransactions);
}

// Validação e cadastro de uma nova movimentação.
form.addEventListener("submit", event => {
  event.preventDefault();

  const description = descriptionInput.value.trim();
  const amount = Math.round(Number(amountInput.value) * 100) / 100;
  const date = dateInput.value;

  if (!description || !Number.isFinite(amount) || amount <= 0 || !Number.isSafeInteger(Math.round(amount * 100)) || !date) {
    messageElement.textContent = "Confira os campos e informe um valor maior que zero.";
    return;
  }

  const transaction = {
    id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    description,
    amount,
    type: typeInput.value,
    category: categoryInput.value,
    date,
    createdAt: Date.now()
  };

  if (!isValidTransaction(transaction) || !saveTransactions([...transactions, transaction])) return;
  renderApp();
  form.reset();
  dateInput.value = getLocalDate();
  messageElement.textContent = "Movimentação adicionada com sucesso!";
  descriptionInput.focus();
});

// Exclusão por delegação de eventos, com confirmação do usuário.
listElement.addEventListener("click", event => {
  const button = event.target.closest("[data-id]");
  if (!button) return;

  const confirmed = confirm("Deseja realmente excluir esta movimentação?");
  if (!confirmed) return;

  if (!saveTransactions(transactions.filter(item => item.id !== button.dataset.id))) return;
  renderApp();
  messageElement.textContent = "Movimentação excluída.";
});

// Eventos dos filtros e da exportação.
filterInput.addEventListener("change", renderTransactions);
monthFilterInput.addEventListener("change", renderApp);
exportCsvButton.addEventListener("click", exportCSV);

renderApp();
