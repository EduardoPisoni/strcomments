# /\*/ STRComments /\*/

> // Crie comentários estruturados para o seu código //

**STRComments** é uma ferramenta web que gera comentários padronizados e bem formatados para código e SQL. Você escreve o texto, escolhe o tipo e o estilo do comentário e copia o resultado pronto para colar no código.

🔗 **Produção:** https://strcomments.web.app/ (ainda servindo a v1; a v2 está em desenvolvimento neste repositório)

---

## 📌 Por que existe

Em scripts SQL longos, procedures e arquivos de código com muitas seções, comentários desalinhados dificultam a leitura. O STRComments padroniza esses blocos com um clique, deixando o código mais fácil de navegar e de revisar.

---

## ✨ Funcionalidades

### Tipos de comentário

**Title Block**: título de seção centralizado em uma caixa

```sql
/*
|----------------------------------|
|          Section title           |
|----------------------------------|
*/
```

**Table**: cabeçalho com autor, data e propósito *(em breve)*

```sql
------------------------
-- AUTHOR:    Name
-- DATE:      Date
-- PURPOSE:   Text
------------------------
```

**List**: cabeçalho em formato de lista *(em breve)*

```sql
--
-- AUTHOR
--     Author Name
--
-- DATE
--     Creation Date
--
```

### Estilos de comentário

| Estilo | Linguagens |
|---|---|
| `/* */` | SQL, JavaScript, TypeScript, C, Java, CSS, PHP |
| `--` | SQL, Lua, Haskell |
| `//` | JavaScript, TypeScript, C#, Go, Java |
| `#` | Python, Shell, Ruby, YAML |
| `<!-- -->` | HTML, XML, Markdown |

Exemplo com `--`:

```sql
-- |----------------------------------|
-- |          Section title           |
-- |----------------------------------|
```

### Opções

- **Resultado ao vivo**: o comentário é atualizado enquanto você digita
- **Multilinha**: aceita quantas linhas forem necessárias
- **UPPERCASE**: converte o texto para maiúsculas
- **White lines**: adiciona linhas em branco ao redor do texto
- **Max width**: quebra o texto para que nenhuma linha passe da largura escolhida (80 colunas por padrão)
- **Proteção do comentário**: sequências que encerrariam o comentário antes da hora, como `*/` ou `-->`, são separadas (`* /`, `-- >`) e a interface avisa
- **Copy** e **Clear**
- As opções escolhidas ficam salvas no navegador, e o tipo de comentário fica na URL (`?type=block`)

---

## 🛠️ Stack

| Camada | Tecnologia |
|---|---|
| Interface | Vue 3 + TypeScript + Vite |
| Lógica de formatação | TypeScript puro (`src/core`) |
| Testes unitários | Vitest |
| Testes end-to-end | Playwright *(planejado)* |
| Hospedagem | Firebase Hosting |
| CI/CD | GitHub Actions *(planejado)* |

---

## 📁 Estrutura do projeto

```
strcomments/
├── src/
│   ├── core/              # Funções puras que geram os comentários, sem dependência de UI
│   │   ├── block.ts       # Title Block
│   │   ├── styles.ts      # Estilos de comentário e proteção contra */ e -->
│   │   └── text.ts        # Divisão e quebra de linhas
│   ├── components/        # Componentes Vue
│   ├── App.vue
│   ├── commentTypes.ts    # Tipos de comentário exibidos na interface
│   ├── preferences.ts     # Opções salvas no navegador
│   └── urlState.ts        # Tipo de comentário na URL
├── tests/                 # Testes do core com Vitest
│   └── fixtures/          # Saídas de referência geradas pela v1
└── scripts/               # Scripts de apoio ao desenvolvimento
```

O `core` não depende da interface. Isso permite testar a formatação de forma isolada e reaproveitá-la em outros lugares, como uma extensão para VS Code.

### Compatibilidade com a v1

O Title Block da v2 gera exatamente a mesma saída da v1 (com as opções padrão). Isso é garantido por testes que comparam o `core` com saídas capturadas da própria v1, em [`tests/fixtures/v1-block.json`](tests/fixtures/v1-block.json).

---

## 🚀 Rodando localmente

**Pré-requisito:** Node.js 20+

```bash
# Instalar dependências
npm install

# Rodar em modo de desenvolvimento
npm run dev

# Testes unitários
npm test

# Build de produção (inclui checagem de tipos)
npm run build
```

---

## 🗺️ Roadmap

- [x] Title Block
- [x] Opções UPPERCASE e White lines
- [x] Reescrita em Vue 3 + TypeScript
- [x] `core` com testes, incluindo compatibilidade com a v1
- [x] Estilos de comentário `/* */`, `--`, `//`, `#` e `<!-- -->`
- [x] Largura máxima com quebra de linha
- [ ] Tipos **Table** e **List**
- [ ] Acessibilidade: revisão completa de navegação por teclado e leitores de tela
- [ ] Testes end-to-end com Playwright
- [ ] CI e deploy automático no Firebase Hosting com GitHub Actions
- [ ] Extensão para VS Code reaproveitando o `core`

---

## 👤 Autor

Criado por **Eduardo Pisoni**: [LinkedIn](https://www.linkedin.com/in/eduardo-pisoni/)
