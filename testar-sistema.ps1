# Script PowerShell para testar o sistema

Write-Host "🧪 Testando Sistema de Gestão Escolar" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$baseUrl = "http://localhost:8080/api"

# Verificar se o servidor está rodando
Write-Host "1. Verificando se o servidor está rodando..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "$baseUrl/estatisticas" -Method GET -UseBasicParsing
    Write-Host "✅ Servidor está rodando!" -ForegroundColor Green
} catch {
    Write-Host "❌ Servidor não está rodando! Execute: mvn spring-boot:run" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Cadastrar Professor
Write-Host "2. Cadastrando professor..." -ForegroundColor Yellow
try {
    $professor = @{
        nome = "João Silva"
        cpf = "123.456.789-00"
        salario = 5000.00
    } | ConvertTo-Json

    $response = Invoke-RestMethod -Uri "$baseUrl/professores" -Method POST -ContentType "application/json" -Body $professor
    Write-Host "✅ Professor cadastrado com sucesso!" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Erro ao cadastrar professor: $_" -ForegroundColor Yellow
}

Write-Host ""

# Cadastrar Alunos
Write-Host "3. Cadastrando alunos..." -ForegroundColor Yellow
$alunos = @(
    @{ nome = "Ana Santos"; cpf = "111.111.111-11"; mat = "A111" },
    @{ nome = "Bruno Costa"; cpf = "222.222.222-22"; mat = "B222" },
    @{ nome = "Carla Lima"; cpf = "333.333.333-33"; mat = "C333" }
)

foreach ($aluno in $alunos) {
    try {
        $body = $aluno | ConvertTo-Json
        Invoke-RestMethod -Uri "$baseUrl/alunos" -Method POST -ContentType "application/json" -Body $body | Out-Null
        Write-Host "✅ Aluno $($aluno.nome) cadastrado!" -ForegroundColor Green
    } catch {
        Write-Host "⚠️  Erro ao cadastrar aluno $($aluno.nome): $_" -ForegroundColor Yellow
    }
}

Write-Host ""

# Listar Professores
Write-Host "4. Listando professores..." -ForegroundColor Yellow
try {
    $professores = Invoke-RestMethod -Uri "$baseUrl/professores" -Method GET
    Write-Host "Total de professores: $($professores.Count)" -ForegroundColor Cyan
    foreach ($prof in $professores) {
        Write-Host "  - $($prof.nome) (CPF: $($prof.cpf)) - R$ $($prof.salario)" -ForegroundColor White
    }
} catch {
    Write-Host "⚠️  Erro ao listar professores: $_" -ForegroundColor Yellow
}

Write-Host ""

# Listar Alunos
Write-Host "5. Listando alunos..." -ForegroundColor Yellow
try {
    $alunosList = Invoke-RestMethod -Uri "$baseUrl/alunos" -Method GET
    Write-Host "Total de alunos: $($alunosList.Count)" -ForegroundColor Cyan
    foreach ($aluno in $alunosList) {
        Write-Host "  - $($aluno.nome) (Mat: $($aluno.mat))" -ForegroundColor White
    }
} catch {
    Write-Host "⚠️  Erro ao listar alunos: $_" -ForegroundColor Yellow
}

Write-Host ""

# Estatísticas
Write-Host "6. Estatísticas..." -ForegroundColor Yellow
try {
    $stats = Invoke-RestMethod -Uri "$baseUrl/estatisticas" -Method GET
    Write-Host "Total de Professores: $($stats.totalProfessores)" -ForegroundColor Cyan
    Write-Host "Total de Alunos: $($stats.totalAlunos)" -ForegroundColor Cyan
    Write-Host "Total de Turmas: $($stats.totalTurmas)" -ForegroundColor Cyan
    Write-Host "Média Geral: $($stats.mediaGeral)" -ForegroundColor Cyan
} catch {
    Write-Host "⚠️  Erro ao buscar estatísticas: $_" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "✅ Testes concluídos!" -ForegroundColor Green
Write-Host ""
Write-Host "🌐 Acesse no navegador: http://localhost:8080" -ForegroundColor Cyan

