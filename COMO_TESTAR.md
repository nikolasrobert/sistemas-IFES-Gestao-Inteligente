# 🧪 Como Testar o Sistema

## 📋 Pré-requisitos
- Java 17+ instalado
- Maven instalado (ou use o Maven wrapper)
- Navegador web (Chrome, Firefox, Edge)

## 🚀 Passo 1: Executar a Aplicação

### Opção A: Via Maven (Recomendado)
```bash
mvn spring-boot:run
```

### Opção B: Via IntelliJ IDEA
1. Clique com botão direito em `EscolaApplication.java`
2. Selecione "Run 'EscolaApplication'"

### Verificação
Você deve ver no console algo como:
```
Started EscolaApplication in X.XXX seconds
```

## 🌐 Passo 2: Acessar no Navegador

Abra seu navegador e acesse:
```
http://localhost:8080
```

Você verá a interface do sistema!

## ✅ Passo 3: Testar Interface Web

### 3.1 Dashboard
- Clique na aba "Dashboard"
- Veja as estatísticas (devem estar zeradas inicialmente)

### 3.2 Cadastrar Professor
1. Clique na aba "Professores"
2. Clique em "➕ Novo Professor"
3. Preencha:
   - Nome: `João Silva`
   - CPF: `123.456.789-00`
   - Salário: `5000`
4. Clique em "Cadastrar"
5. Veja o professor aparecer na tabela

### 3.3 Cadastrar Aluno
1. Clique na aba "Alunos"
2. Clique em "➕ Novo Aluno"
3. Preencha:
   - Nome: `Maria Santos`
   - CPF: `987.654.321-00`
   - Matrícula: `M001`
4. Clique em "Cadastrar"
5. Veja o aluno aparecer na tabela

### 3.4 Cadastrar Turma (via API - explicado abaixo)
O cadastro de turma via interface ainda não está implementado, mas você pode usar a API diretamente ou vou criar um exemplo.

## 🔌 Passo 4: Testar API REST

### Usando cURL (Terminal/CMD)

#### 4.1 Listar Professores
```bash
curl http://localhost:8080/api/professores
```

#### 4.2 Listar Alunos
```bash
curl http://localhost:8080/api/alunos
```

#### 4.3 Cadastrar Professor via API
```bash
curl -X POST http://localhost:8080/api/professores ^
  -H "Content-Type: application/json" ^
  -d "{\"nome\":\"Ana Costa\",\"cpf\":\"111.222.333-44\",\"salario\":6000}"
```

**Nota no Windows (PowerShell):** Use aspas simples ou escape diferente:
```powershell
curl -X POST http://localhost:8080/api/professores `
  -H "Content-Type: application/json" `
  -d '{\"nome\":\"Ana Costa\",\"cpf\":\"111.222.333-44\",\"salario\":6000}'
```

#### 4.4 Cadastrar Aluno via API
```powershell
curl -X POST http://localhost:8080/api/alunos `
  -H "Content-Type: application/json" `
  -d '{\"nome\":\"Pedro Oliveira\",\"cpf\":\"555.666.777-88\",\"mat\":\"P001\"}'
```

#### 4.5 Ver Estatísticas
```bash
curl http://localhost:8080/api/estatisticas
```

## 📝 Passo 5: Teste Completo com Dados

Vou criar um script para você testar tudo de uma vez. Veja o arquivo `testar-sistema.ps1` ou use os exemplos abaixo.

### Cadastrar Professor e Aluno via API:
```powershell
# Professor
Invoke-RestMethod -Uri "http://localhost:8080/api/professores" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"nome":"Hilario","cpf":"123.456.789-00","salario":5000}'

# Alunos
Invoke-RestMethod -Uri "http://localhost:8080/api/alunos" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"nome":"Ana","cpf":"111.111.111-11","mat":"A111"}'

Invoke-RestMethod -Uri "http://localhost:8080/api/alunos" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"nome":"Bruno","cpf":"222.222.222-22","mat":"B222"}'
```

Depois, recarregue a página no navegador e veja os dados aparecerem!

## 🐛 Solução de Problemas

### Erro: "Port 8080 already in use"
Algum outro processo está usando a porta 8080. Soluções:
1. Feche outros programas Java
2. Ou mude a porta em `src/main/resources/application.properties`:
   ```
   server.port=8081
   ```
   Depois atualize o `app.js` para usar a porta 8081.

### Erro: "mvn não encontrado"
Instale o Maven ou use o Maven wrapper se disponível.

### Interface não carrega
1. Verifique se o servidor está rodando
2. Abra o Console do Navegador (F12) para ver erros
3. Verifique se a URL está correta: `http://localhost:8080`

### API retorna erro
Verifique no console do servidor (terminal onde rodou `mvn spring-boot:run`) se há erros.

## 📊 Checklist de Testes

- [ ] Aplicação inicia sem erros
- [ ] Interface web carrega em `http://localhost:8080`
- [ ] Dashboard mostra estatísticas
- [ ] Cadastro de professor funciona
- [ ] Cadastro de aluno funciona
- [ ] Listagem de professores funciona
- [ ] Listagem de alunos funciona
- [ ] API `/api/estatisticas` retorna dados
- [ ] API `/api/professores` retorna dados
- [ ] API `/api/alunos` retorna dados

