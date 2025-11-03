# 🎓 Sistema de Gestão Escolar

Sistema web completo para gestão de professores, alunos e turmas, com cálculo automático de médias e avaliações.

## ✨ Funcionalidades

- ✅ Cadastro de Professores
- ✅ Cadastro de Alunos
- ✅ Cadastro de Turmas com avaliações (Provas e Trabalhos)
- ✅ Cálculo automático de médias
- ✅ Dashboard com estatísticas
- ✅ Interface web moderna e responsiva

## 🛠️ Tecnologias

- **Backend**: Spring Boot 3.2.0 + Java 17
- **Frontend**: HTML5 + CSS3 + JavaScript (Vanilla)
- **Build Tool**: Maven

## 📋 Pré-requisitos

- Java 17 ou superior
- Maven 3.6+

## 🚀 Como executar

### 1. Clone o repositório
```bash
git clone <seu-repositorio>
cd sistema_Escola
```

### 2. Compile o projeto
```bash
mvn clean install
```

### 3. Execute a aplicação
```bash
mvn spring-boot:run
```

### 4. Acesse no navegador
Abra o navegador e acesse:
```
http://localhost:8080
```

## 🧪 Como Testar

### Teste Rápido (Interface Web)
1. Acesse `http://localhost:8080` no navegador
2. Clique em "Professores" → "➕ Novo Professor"
3. Preencha os dados e cadastre
4. Veja o professor aparecer na lista

### Teste via Script Automático (PowerShell)
Execute o script de teste:
```powershell
.\testar-sistema.ps1
```

### Teste via API (cURL/Postman)
Veja exemplos em `testar-api.http` ou `COMO_TESTAR.md`

**Exemplo rápido via PowerShell:**
```powershell
# Cadastrar professor
Invoke-RestMethod -Uri "http://localhost:8080/api/professores" `
  -Method POST -ContentType "application/json" `
  -Body '{"nome":"João","cpf":"123.456.789-00","salario":5000}'
```

## 📁 Estrutura do Projeto

```
sistema_Escola/
├── src/
│   ├── main/
│   │   ├── java/com/escola/
│   │   │   ├── model/          # Modelos de dados
│   │   │   ├── service/        # Lógica de negócio
│   │   │   ├── controller/     # API REST
│   │   │   └── EscolaApplication.java
│   │   └── resources/
│   │       ├── static/         # Frontend (HTML/CSS/JS)
│   │       └── application.properties
├── pom.xml
└── README.md
```

## 🔌 API Endpoints

### Professores
- `GET /api/professores` - Lista todos os professores
- `POST /api/professores` - Cadastra um novo professor

### Alunos
- `GET /api/alunos` - Lista todos os alunos
- `POST /api/alunos` - Cadastra um novo aluno

### Turmas
- `GET /api/turmas` - Lista todas as turmas
- `GET /api/turmas/{id}` - Detalhes de uma turma específica
- `POST /api/turmas` - Cadastra uma nova turma

### Estatísticas
- `GET /api/estatisticas` - Retorna estatísticas gerais

## 📝 Exemplo de Uso

### Cadastrar um Professor via API
```bash
curl -X POST http://localhost:8080/api/professores \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João Silva",
    "cpf": "123.456.789-00",
    "salario": 5000.00
  }'
```

### Cadastrar um Aluno via API
```bash
curl -X POST http://localhost:8080/api/alunos \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Maria Santos",
    "cpf": "987.654.321-00",
    "mat": "M001"
  }'
```

## 🎨 Interface

A interface web oferece:
- Dashboard com estatísticas em tempo real
- Formulários de cadastro intuitivos
- Visualização detalhada de turmas e médias
- Design responsivo para desktop e mobile

## 🔧 Desenvolvimento

### Rodar em modo desenvolvimento
```bash
mvn spring-boot:run
```

O frontend será servido automaticamente em `http://localhost:8080`

## 📄 Licença

Este projeto foi desenvolvido como trabalho acadêmico de Programação Orientada a Objetos.

## 👤 Autor

Seu Nome - [GitHub](https://github.com/seu-usuario)

## 🚧 Melhorias Futuras

- [ ] Persistência em banco de dados
- [ ] Autenticação e autorização
- [ ] Exportação de relatórios em PDF
- [ ] Gráficos de desempenho
- [ ] Sistema de notificações

