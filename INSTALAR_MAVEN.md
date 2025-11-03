# 📦 Como Instalar Maven no Windows

## Opção 1: Via Winget (Recomendado - Mais Fácil)

Abra o PowerShell **como Administrador** e execute:

```powershell
winget install Apache.Maven
```

Depois, feche e reabra o PowerShell e teste:
```powershell
mvn -version
```

## Opção 2: Download Manual

1. Baixe o Maven: https://maven.apache.org/download.cgi
   - Baixe o arquivo `apache-maven-3.9.x-bin.zip`

2. Extraia para uma pasta (ex: `C:\Program Files\Apache\maven`)

3. Adicione ao PATH:
   - Pressione `Win + R`, digite `sysdm.cpl` e Enter
   - Vá em "Avançado" → "Variáveis de Ambiente"
   - Em "Variáveis do sistema", encontre `Path` e clique em "Editar"
   - Clique em "Novo" e adicione: `C:\Program Files\Apache\maven\bin`
   - Clique OK em todas as janelas

4. Feche e reabra o PowerShell, teste:
   ```powershell
   mvn -version
   ```

## Opção 3: Usar Chocolatey

Se você tem Chocolatey instalado:
```powershell
choco install maven
```

## ⚠️ Importante

Depois de instalar, **sempre feche e reabra o terminal** para que as mudanças no PATH tenham efeito.

