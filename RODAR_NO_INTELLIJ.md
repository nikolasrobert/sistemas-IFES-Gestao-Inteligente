# 🚀 Como Rodar no IntelliJ IDEA

## Passo a Passo Simples

### 1. Abrir o Projeto
- File → Open → Selecione a pasta `sistema_Escola`
- Aguarde o IntelliJ indexar (pode demorar na primeira vez)

### 2. Configurar o JDK (se necessário)
- File → Project Structure (Ctrl+Alt+Shift+S)
- Em "Project Settings" → "Project"
- Escolha um JDK 17 ou superior
- Se não aparecer, clique em "Add SDK" → "Download JDK"
- Escolha Java 17 (LTS) ou 21

### 3. Sincronizar Maven
- O IntelliJ deve detectar o `pom.xml` automaticamente
- Se aparecer um aviso, clique em "Import Maven Project"
- Ou: View → Tool Windows → Maven → Clique no ícone de atualização 🔄

### 4. Executar a Aplicação

**Método 1: Run Direto**
- Abra: `src/main/java/com/escola/EscolaApplication.java`
- Clique com botão direito no arquivo
- Selecione: **"Run 'EscolaApplication.main()'"**
- Ou pressione: **Shift + F10**

**Método 2: Run Configuration**
- Run → Edit Configurations
- Clique no ➕ → Application
- Name: `EscolaApplication`
- Main class: `com.escola.EscolaApplication`
- Clique OK e depois Run ▶

### 5. Verificar se Rodou
No console do IntelliJ, você deve ver:
```
  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_\__, | / / / /
 =========|_|==============|___/=/_/_/_/
 :: Spring Boot ::        (v3.2.0)

Started EscolaApplication in X.XXX seconds
```

### 6. Acessar no Navegador
Abra: `http://localhost:8080`

## ✅ Pronto!
Agora você pode testar a interface web!

## 🔧 Se Der Erro

### Erro: "Cannot resolve symbol"
- File → Invalidate Caches → Invalidate and Restart
- Aguarde o IntelliJ reindexar

### Erro: "Maven project not found"
- Clique com botão direito no `pom.xml`
- "Add as Maven Project"

### Erro: "Port 8080 already in use"
- Altere em `src/main/resources/application.properties`:
  ```
  server.port=8081
  ```
- E acesse `http://localhost:8081`

### Dependências não baixadas
- View → Tool Windows → Maven
- Clique com botão direito no projeto → "Reload Project"

