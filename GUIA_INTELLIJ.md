# 🎯 Guia Passo a Passo: Rodar no IntelliJ IDEA

## 📋 Checklist Rápido

- [ ] Projeto aberto no IntelliJ
- [ ] JDK configurado (17+)
- [ ] Maven sincronizado
- [ ] Aplicação rodando
- [ ] Navegador aberto em http://localhost:8080

---

## 🚀 Passo 1: Abrir o Projeto

1. Abra o IntelliJ IDEA
2. **File** → **Open**
3. Selecione a pasta: `D:\Nikolas\Desktop\Trabalho POO\sistema_Escola`
4. Clique em **OK**
5. ⏳ **Aguarde** o IntelliJ indexar o projeto (pode demorar alguns minutos na primeira vez)

---

## ⚙️ Passo 2: Verificar Configuração do JDK

1. **File** → **Project Structure** (ou `Ctrl+Alt+Shift+S`)
2. No lado esquerdo, clique em **Project**
3. Em **SDK**, verifique se tem um JDK selecionado
   - Se aparecer "No SDK", clique em **Add SDK** → **Download JDK**
   - Escolha **Java 17** ou **Java 21** (LTS)
   - Clique em **Download** e aguarde
4. Clique em **Apply** → **OK**

---

## 🔄 Passo 3: Sincronizar Maven

### Opção A: Automático (Recomendado)
- O IntelliJ geralmente detecta o `pom.xml` automaticamente
- Se aparecer uma notificação no canto inferior direito:
  - Clique em **"Import Maven Project"** ou **"Enable Auto-Import"**

### Opção B: Manual
1. Clique com botão direito no arquivo `pom.xml` (na raiz do projeto)
2. Selecione **"Add as Maven Project"**

### Verificar se funcionou:
1. **View** → **Tool Windows** → **Maven** (ou `Alt+5`)
2. Você deve ver uma árvore com:
   ```
   sistema_Escola
     ├── Lifecycle
     ├── Plugins
     └── Dependencies
   ```
3. Se não aparecer, clique no ícone de atualização 🔄 no painel Maven

---

## ▶️ Passo 4: Executar a Aplicação

### Método 1: Run Direto (Mais Fácil) ⭐

1. No painel lateral esquerdo (Project), navegue até:
   ```
   src/main/java/com/escola/EscolaApplication.java
   ```
2. Clique com o **botão direito** no arquivo `EscolaApplication.java`
3. Selecione: **"Run 'EscolaApplication.main()'"**
   - Ou simplesmente pressione: **`Shift + F10`**
4. ⏳ Aguarde compilar e iniciar

### Método 2: Run Configuration

1. **Run** → **Edit Configurations...**
2. Clique no ➕ (Add New Configuration)
3. Selecione **Application**
4. Configure:
   - **Name**: `EscolaApplication`
   - **Main class**: `com.escola.EscolaApplication`
   - **Use classpath of module**: `sistema_Escola`
5. Clique em **OK**
6. Clique no botão **Run ▶** (ou `Shift+F10`)

---

## ✅ Passo 5: Verificar se Está Rodando

### No Console do IntelliJ (parte inferior):
Você deve ver algo assim:

```
  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_\__, | / / / /
 =========|_|==============|___/=/_/_/_/
 :: Spring Boot ::        (v3.2.0)

2024-XX-XX INFO  ... Starting EscolaApplication ...
2024-XX-XX INFO  ... Started EscolaApplication in X.XXX seconds
```

### Se aparecer:
```
Started EscolaApplication in X.XXX seconds
```

✅ **SUCESSO!** A aplicação está rodando!

---

## 🌐 Passo 6: Acessar no Navegador

1. Abra seu navegador (Chrome, Firefox, Edge, etc.)
2. Digite na barra de endereço:
   ```
   http://localhost:8080
   ```
3. Pressione **Enter**

### Você deve ver:
- 🎓 **Sistema de Gestão Escolar**
- Abas: Dashboard, Professores, Alunos, Turmas
- Interface bonita com gradiente roxo/azul

---

## 🧪 Passo 7: Testar

1. Clique na aba **"Professores"**
2. Clique no botão **"➕ Novo Professor"**
3. Preencha:
   - **Nome**: `João Silva`
   - **CPF**: `123.456.789-00`
   - **Salário**: `5000`
4. Clique em **"Cadastrar"**
5. ✅ Você deve ver o professor aparecer na tabela abaixo!

---

## 🐛 Problemas Comuns e Soluções

### ❌ Erro: "Cannot resolve symbol"
**Solução:**
1. **File** → **Invalidate Caches...**
2. Marque todas as opções
3. Clique em **Invalidate and Restart**
4. Aguarde o IntelliJ reiniciar e reindexar

### ❌ Erro: "Maven project not found"
**Solução:**
1. Clique com botão direito no `pom.xml`
2. Selecione **"Add as Maven Project"**

### ❌ Erro: "Port 8080 already in use"
**Solução:**
1. Feche outras aplicações Java
2. Ou altere a porta:
   - Abra: `src/main/resources/application.properties`
   - Mude: `server.port=8081`
   - Acesse: `http://localhost:8081`

### ❌ Erro: "No SDK specified"
**Solução:**
1. **File** → **Project Structure**
2. **Project** → **SDK**
3. Selecione um JDK ou baixe um novo

### ❌ Dependências não baixam
**Solução:**
1. **View** → **Tool Windows** → **Maven**
2. Clique com botão direito no projeto
3. **Reload Project** (ou pressione `Ctrl+Shift+O`)

### ❌ Aplicação para de rodar
**Solução:**
- Verifique o console para mensagens de erro
- Clique no botão **Run ▶** novamente

---

## 📸 Screenshots Visuais

### Como deve ficar o Run Configuration:
```
┌─────────────────────────────────────┐
│ Run/Debug Configurations            │
├─────────────────────────────────────┤
│ ➕ Application                      │
│   Name: EscolaApplication           │
│   Main class: com.escola...         │
│   Module: sistema_Escola            │
│   Use classpath of module: ✓        │
└─────────────────────────────────────┘
```

### Console quando rodando:
```
Started EscolaApplication in 2.345 seconds (JVM running for 3.456)
```

---

## ✅ Checklist Final

Antes de pedir ajuda, verifique:
- [ ] Projeto está aberto no IntelliJ
- [ ] JDK está configurado (File → Project Structure)
- [ ] Maven está sincronizado (aparece no painel Maven)
- [ ] Arquivo `EscolaApplication.java` existe
- [ ] Conseguiu clicar em "Run"
- [ ] Console mostra "Started EscolaApplication"
- [ ] Navegador abre http://localhost:8080
- [ ] Interface carrega (não dá erro 404)

---

## 🎉 Pronto!

Se tudo funcionou, você deve ver a interface web rodando perfeitamente!

**Dúvidas?** Me chame que eu ajudo! 😊

