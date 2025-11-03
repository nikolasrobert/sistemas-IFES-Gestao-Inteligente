const API_BASE = 'http://localhost:8080/api';

// Navegação entre tabs
function showTab(tabName) {
    // Esconde todas as tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab').forEach(btn => {
        btn.classList.remove('active');
    });

    // Mostra a tab selecionada
    document.getElementById(tabName).classList.add('active');
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

    // Carrega dados específicos
    if (tabName === 'dashboard') {
        carregarEstatisticas();
    } else if (tabName === 'professores') {
        carregarProfessores();
    } else if (tabName === 'alunos') {
        carregarAlunos();
    } else if (tabName === 'turmas') {
        carregarTurmas();
    }
}

// Estatísticas
async function carregarEstatisticas() {
    try {
        const response = await fetch(`${API_BASE}/estatisticas`);
        const stats = await response.json();
        
        document.getElementById('total-professores').textContent = stats.totalProfessores;
        document.getElementById('total-alunos').textContent = stats.totalAlunos;
        document.getElementById('total-turmas').textContent = stats.totalTurmas;
        document.getElementById('media-geral').textContent = stats.mediaGeral.toFixed(2);
    } catch (error) {
        console.error('Erro ao carregar estatísticas:', error);
    }
}

// Professores
async function carregarProfessores() {
    try {
        const response = await fetch(`${API_BASE}/professores`);
        const professores = await response.json();
        
        const tbody = document.getElementById('professores-table');
        if (professores.length === 0) {
            tbody.innerHTML = '<tr><td colspan="3" class="empty">Nenhum professor cadastrado</td></tr>';
            return;
        }
        
        tbody.innerHTML = professores.map(prof => `
            <tr>
                <td>${prof.nome}</td>
                <td>${prof.cpf}</td>
                <td>R$ ${prof.salario.toFixed(2)}</td>
            </tr>
        `).join('');
    } catch (error) {
        console.error('Erro ao carregar professores:', error);
    }
}

async function cadastrarProfessor(event) {
    event.preventDefault();
    
    const professor = {
        nome: document.getElementById('nome-professor').value,
        cpf: document.getElementById('cpf-professor').value,
        salario: parseFloat(document.getElementById('salario-professor').value)
    };
    
    try {
        const response = await fetch(`${API_BASE}/professores`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(professor)
        });
        
        if (response.ok) {
            alert('Professor cadastrado com sucesso!');
            fecharModal('modal-professor');
            document.getElementById('form-professor').reset();
            carregarProfessores();
            carregarEstatisticas();
        }
    } catch (error) {
        alert('Erro ao cadastrar professor');
        console.error(error);
    }
}

function abrirModalProfessor() {
    document.getElementById('modal-professor').style.display = 'block';
}

// Alunos
async function carregarAlunos() {
    try {
        const response = await fetch(`${API_BASE}/alunos`);
        const alunos = await response.json();
        
        const tbody = document.getElementById('alunos-table');
        if (alunos.length === 0) {
            tbody.innerHTML = '<tr><td colspan="3" class="empty">Nenhum aluno cadastrado</td></tr>';
            return;
        }
        
        tbody.innerHTML = alunos.map(aluno => `
            <tr>
                <td>${aluno.nome}</td>
                <td>${aluno.cpf}</td>
                <td>${aluno.mat}</td>
            </tr>
        `).join('');
    } catch (error) {
        console.error('Erro ao carregar alunos:', error);
    }
}

async function cadastrarAluno(event) {
    event.preventDefault();
    
    const aluno = {
        nome: document.getElementById('nome-aluno').value,
        cpf: document.getElementById('cpf-aluno').value,
        mat: document.getElementById('mat-aluno').value
    };
    
    try {
        const response = await fetch(`${API_BASE}/alunos`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(aluno)
        });
        
        if (response.ok) {
            alert('Aluno cadastrado com sucesso!');
            fecharModal('modal-aluno');
            document.getElementById('form-aluno').reset();
            carregarAlunos();
            carregarEstatisticas();
        }
    } catch (error) {
        alert('Erro ao cadastrar aluno');
        console.error(error);
    }
}

function abrirModalAluno() {
    document.getElementById('modal-aluno').style.display = 'block';
}

// Turmas
async function carregarTurmas() {
    try {
        const response = await fetch(`${API_BASE}/turmas`);
        const turmas = await response.json();
        
        const grid = document.getElementById('turmas-grid');
        if (turmas.length === 0) {
            grid.innerHTML = '<div class="empty-message">Nenhuma turma cadastrada</div>';
            return;
        }
        
        // Carregar médias para cada turma
        const turmasComMedias = await Promise.all(
            turmas.map(async (turma, index) => {
                try {
                    const detalhesResponse = await fetch(`${API_BASE}/turmas/${index}`);
                    if (detalhesResponse.ok) {
                        const detalhes = await detalhesResponse.json();
                        return { ...turma, mediaTurma: detalhes.mediaTurma || 0 };
                    }
                } catch (e) {
                    console.error(`Erro ao carregar média da turma ${index}:`, e);
                }
                return { ...turma, mediaTurma: 0 };
            })
        );
        
        grid.innerHTML = turmasComMedias.map((turma, index) => {
            return `
                <div class="turma-card">
                    <h3>${turma.nome}</h3>
                    <p><strong>Professor:</strong> ${turma.prof?.nome || 'N/A'}</p>
                    <p><strong>Período:</strong> ${turma.ano}/${turma.sem}</p>
                    <p><strong>Alunos:</strong> ${turma.alunos?.length || 0}</p>
                    <p class="media-badge">Média: ${turma.mediaTurma.toFixed(2)}</p>
                    <button class="btn-secondary" onclick="verDetalhesTurma(${index})" style="margin-top: 15px; width: 100%;">
                        Ver Detalhes
                    </button>
                </div>
            `;
        }).join('');
    } catch (error) {
        console.error('Erro ao carregar turmas:', error);
    }
}

let turmaAtualIndex = -1; // Armazenar índice da turma sendo visualizada

async function verDetalhesTurma(index) {
    turmaAtualIndex = index;
    try {
        const response = await fetch(`${API_BASE}/turmas/${index}`);
        if (!response.ok) {
            alert('Turma não encontrada');
            return;
        }
        
        const data = await response.json();
        const turma = data.turma;
        const medias = data.medias;
        const mediaTurma = data.mediaTurma;
        
        let html = `
            <div style="margin-bottom: 20px;">
                <p><strong>Disciplina:</strong> ${turma.nome}</p>
                <p><strong>Professor:</strong> ${turma.prof?.nome || 'N/A'} (${turma.prof?.cpf || 'N/A'})</p>
                <p><strong>Período:</strong> ${turma.ano}/${turma.sem}</p>
                <p><strong>Total de Alunos:</strong> ${turma.alunos?.length || 0}</p>
            </div>
            <table class="nota-table">
                <thead>
                    <tr>
                        <th>Aluno</th>
                        ${turma.avs?.map(av => `<th>${av.nome}</th>`).join('') || ''}
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        medias.forEach(mediaAluno => {
            html += '<tr>';
            html += `<td>${mediaAluno.aluno.nome} (${mediaAluno.aluno.mat})</td>`;
            mediaAluno.notas.forEach(nota => {
                html += `<td>${nota.nota.toFixed(2)}</td>`;
            });
            html += `<td><strong>${mediaAluno.total.toFixed(2)}</strong></td>`;
            html += '</tr>';
        });
        
        html += `
                </tbody>
            </table>
            <div style="margin-top: 20px; padding: 15px; background: #f8f9fa; border-radius: 5px;">
                <strong>Média da Turma: ${mediaTurma.toFixed(2)}</strong>
            </div>
        `;
        
        document.getElementById('turma-detalhes-titulo').textContent = `Detalhes: ${turma.nome}`;
        document.getElementById('turma-detalhes-conteudo').innerHTML = html;
        document.getElementById('btn-adicionar-avaliacao').style.display = 'block';
        document.getElementById('modal-turma-detalhes').style.display = 'block';
    } catch (error) {
        console.error('Erro ao carregar detalhes da turma:', error);
        alert('Erro ao carregar detalhes da turma');
    }
}

async function abrirModalTurma() {
    // Carregar professores para o select
    try {
        const professores = await fetch(`${API_BASE}/professores`).then(r => r.json());
        const selectProf = document.getElementById('prof-turma');
        selectProf.innerHTML = '<option value="">Selecione um professor...</option>';
        professores.forEach(prof => {
            const option = document.createElement('option');
            option.value = prof.cpf;
            option.textContent = `${prof.nome} (${prof.cpf})`;
            selectProf.appendChild(option);
        });
    } catch (error) {
        console.error('Erro ao carregar professores:', error);
    }

    // Carregar alunos para checkboxes
    try {
        const alunos = await fetch(`${API_BASE}/alunos`).then(r => r.json());
        const container = document.getElementById('alunos-checkboxes');
        
        if (alunos.length === 0) {
            container.innerHTML = '<p style="color: #dc3545;">Nenhum aluno cadastrado. Cadastre alunos primeiro na aba Alunos.</p>';
        } else {
            container.innerHTML = alunos.map(aluno => `
                <label style="display: block; padding: 8px; cursor: pointer;">
                    <input type="checkbox" name="alunos-turma" value="${aluno.mat}" style="margin-right: 8px;">
                    ${aluno.nome} (Matrícula: ${aluno.mat})
                </label>
            `).join('');
        }
    } catch (error) {
        console.error('Erro ao carregar alunos:', error);
        document.getElementById('alunos-checkboxes').innerHTML = '<p style="color: #dc3545;">Erro ao carregar alunos.</p>';
    }

    document.getElementById('modal-turma').style.display = 'block';
}

async function cadastrarTurma(event) {
    event.preventDefault();

    // Buscar dados do formulário
    const nome = document.getElementById('nome-turma').value;
    const ano = parseInt(document.getElementById('ano-turma').value);
    const sem = parseInt(document.getElementById('sem-turma').value);
    const cpfProf = document.getElementById('prof-turma').value;
    
    // Buscar professor
    const professores = await fetch(`${API_BASE}/professores`).then(r => r.json());
    const professor = professores.find(p => p.cpf === cpfProf);
    
    if (!professor) {
        alert('Professor não encontrado!');
        return;
    }

    // Buscar alunos selecionados
    const checkboxes = document.querySelectorAll('input[name="alunos-turma"]:checked');
    if (checkboxes.length === 0) {
        alert('Selecione pelo menos um aluno!');
        return;
    }

    const alunos = await fetch(`${API_BASE}/alunos`).then(r => r.json());
    const alunosSelecionados = Array.from(checkboxes).map(cb => {
        return alunos.find(a => a.mat === cb.value);
    }).filter(a => a != null);

    // Criar objeto turma (sem avaliações por enquanto)
    const turma = {
        nome: nome,
        ano: ano,
        sem: sem,
        prof: professor,
        alunos: alunosSelecionados,
        avs: [] // Avaliações vazias por enquanto
    };

    try {
        const response = await fetch(`${API_BASE}/turmas`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(turma)
        });

        if (response.ok) {
            alert('Turma cadastrada com sucesso!');
            fecharModal('modal-turma');
            document.getElementById('form-turma').reset();
            carregarTurmas();
            carregarEstatisticas();
        } else {
            alert('Erro ao cadastrar turma');
        }
    } catch (error) {
        alert('Erro ao cadastrar turma');
        console.error(error);
    }
}

function fecharModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Funções para Avaliações
function abrirModalAvaliacao() {
    document.getElementById('modal-avaliacao').style.display = 'block';
    document.getElementById('form-prova').style.display = 'none';
    document.getElementById('form-trabalho').style.display = 'none';
    document.getElementById('tipo-avaliacao').value = '';
}

function mudarTipoAvaliacao() {
    const tipo = document.getElementById('tipo-avaliacao').value;
    document.getElementById('form-prova').style.display = tipo === 'prova' ? 'block' : 'none';
    document.getElementById('form-trabalho').style.display = tipo === 'trabalho' ? 'block' : 'none';
    
    if (tipo === 'prova') {
        carregarFormularioProva();
    } else if (tipo === 'trabalho') {
        carregarFormularioTrabalho();
    }
}

async function carregarFormularioProva() {
    try {
        const response = await fetch(`${API_BASE}/turmas/${turmaAtualIndex}`);
        const data = await response.json();
        const turma = data.turma;
        const alunos = turma.alunos || [];
        
        const nQuestoes = parseInt(document.getElementById('n-questoes-prova').value) || 1;
        
        // Atualizar quando número de questões mudar
        const input = document.getElementById('n-questoes-prova');
        input.oninput = function() {
            const n = parseInt(this.value) || 1;
            atualizarCamposNotasProva(alunos, n);
        };
        
        atualizarCamposNotasProva(alunos, nQuestoes);
    } catch (error) {
        console.error('Erro ao carregar formulário de prova:', error);
    }
}

function atualizarCamposNotasProva(alunos, nQuestoes) {
    const container = document.getElementById('notas-alunos-prova');
    container.innerHTML = alunos.map((aluno, idx) => {
        const campos = Array.from({length: nQuestoes}, (_, i) => 
            `<input type="number" step="0.01" min="0" 
                    id="nota-${idx}-q${i+1}" 
                    placeholder="Q${i+1}" 
                    style="width: 80px; padding: 5px; margin: 2px;">`
        ).join('');
        return `
            <div style="margin-bottom: 10px; padding: 10px; background: white; border-radius: 5px;">
                <strong>${aluno.nome} (${aluno.mat}):</strong><br>
                ${campos}
            </div>
        `;
    }).join('');
}

async function cadastrarProva(event) {
    event.preventDefault();
    
    try {
        const response = await fetch(`${API_BASE}/turmas/${turmaAtualIndex}`);
        const data = await response.json();
        const turma = data.turma;
        const alunos = turma.alunos || [];
        
        const nome = document.getElementById('nome-prova').value;
        const dia = parseInt(document.getElementById('dia-prova').value);
        const mes = parseInt(document.getElementById('mes-prova').value);
        const ano = parseInt(document.getElementById('ano-prova').value);
        const valor = parseFloat(document.getElementById('valor-prova').value);
        const nQuestoes = parseInt(document.getElementById('n-questoes-prova').value);
        
        // Coletar notas dos alunos
        const alunoProvas = alunos.map((aluno, idx) => {
            const notas = Array.from({length: nQuestoes}, (_, i) => {
                const valorNota = parseFloat(document.getElementById(`nota-${idx}-q${i+1}`).value) || 0;
                return valorNota;
            });
            return {
                aluno: aluno,
                notas: notas
            };
        });
        
        const prova = {
            nome: nome,
            dtAplic: { dia: dia, mes: mes, ano: ano },
            valor: valor,
            nQuestoes: nQuestoes,
            notas: alunoProvas
        };
        
        const postResponse = await fetch(`${API_BASE}/turmas/${turmaAtualIndex}/avaliacoes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(prova)
        });
        
        if (postResponse.ok) {
            alert('Prova cadastrada com sucesso!');
            fecharModal('modal-avaliacao');
            verDetalhesTurma(turmaAtualIndex); // Recarregar detalhes
            carregarTurmas(); // Atualizar lista
        } else {
            alert('Erro ao cadastrar prova');
        }
    } catch (error) {
        console.error('Erro ao cadastrar prova:', error);
        alert('Erro ao cadastrar prova');
    }
}

async function carregarFormularioTrabalho() {
    const nGrupos = parseInt(document.getElementById('n-grupos-trabalho').value) || 1;
    
    const input = document.getElementById('n-grupos-trabalho');
    input.oninput = function() {
        const n = parseInt(this.value) || 1;
        atualizarGruposTrabalho(n);
    };
    
    atualizarGruposTrabalho(nGrupos);
}

async function atualizarGruposTrabalho(nGrupos) {
    try {
        const response = await fetch(`${API_BASE}/turmas/${turmaAtualIndex}`);
        const data = await response.json();
        const turma = data.turma;
        const alunos = turma.alunos || [];
        
        const container = document.getElementById('grupos-trabalho');
        container.innerHTML = Array.from({length: nGrupos}, (_, grupoIdx) => {
            return `
                <div style="margin-bottom: 15px; padding: 15px; background: #f8f9fa; border-radius: 5px; border: 1px solid #ddd;">
                    <strong>Grupo ${grupoIdx + 1}:</strong>
                    <div style="margin-top: 10px;">
                        <label>Número de alunos neste grupo:</label>
                        <input type="number" id="n-alunos-grupo-${grupoIdx}" min="1" value="2" onchange="atualizarAlunosGrupo(${grupoIdx})" style="width: 80px; margin-left: 10px;">
                    </div>
                    <div id="alunos-grupo-${grupoIdx}" style="margin-top: 10px;"></div>
                    <div style="margin-top: 10px;">
                        <label>Nota do grupo:</label>
                        <input type="number" step="0.01" id="nota-grupo-${grupoIdx}" required style="width: 100px; margin-left: 10px;">
                    </div>
                </div>
            `;
        }).join('');
        
        // Carregar alunos para todos os grupos
        for (let i = 0; i < nGrupos; i++) {
            atualizarAlunosGrupo(i, alunos);
        }
    } catch (error) {
        console.error('Erro ao atualizar grupos:', error);
    }
}

async function atualizarAlunosGrupo(grupoIdx, alunos = null) {
    if (!alunos) {
        const response = await fetch(`${API_BASE}/turmas/${turmaAtualIndex}`);
        const data = await response.json();
        alunos = data.turma.alunos || [];
    }
    
    const nAlunos = parseInt(document.getElementById(`n-alunos-grupo-${grupoIdx}`).value) || 1;
    const container = document.getElementById(`alunos-grupo-${grupoIdx}`);
    
    container.innerHTML = Array.from({length: nAlunos}, (_, idx) => {
        const options = alunos.map(a => 
            `<option value="${a.mat}">${a.nome} (${a.mat})</option>`
        ).join('');
        return `
            <select id="aluno-grupo-${grupoIdx}-${idx}" style="width: 100%; padding: 5px; margin: 5px 0;">
                <option value="">Selecione o aluno...</option>
                ${options}
            </select>
        `;
    }).join('');
}

async function cadastrarTrabalho(event) {
    event.preventDefault();
    
    try {
        const response = await fetch(`${API_BASE}/turmas/${turmaAtualIndex}`);
        const data = await response.json();
        const turma = data.turma;
        const alunos = turma.alunos || [];
        
        const nome = document.getElementById('nome-trabalho').value;
        const dia = parseInt(document.getElementById('dia-trabalho').value);
        const mes = parseInt(document.getElementById('mes-trabalho').value);
        const ano = parseInt(document.getElementById('ano-trabalho').value);
        const valor = parseFloat(document.getElementById('valor-trabalho').value);
        const nIntegrantes = parseInt(document.getElementById('n-integrantes-trabalho').value);
        const nGrupos = parseInt(document.getElementById('n-grupos-trabalho').value);
        
        // Coletar grupos
        const grupos = Array.from({length: nGrupos}, (_, grupoIdx) => {
            const nAlunosGrupo = parseInt(document.getElementById(`n-alunos-grupo-${grupoIdx}`).value) || 1;
            const alunosGrupo = Array.from({length: nAlunosGrupo}, (_, idx) => {
                const mat = document.getElementById(`aluno-grupo-${grupoIdx}-${idx}`).value;
                return alunos.find(a => a.mat === mat);
            }).filter(a => a != null);
            
            const nota = parseFloat(document.getElementById(`nota-grupo-${grupoIdx}`).value) || 0;
            
            return {
                alunos: alunosGrupo,
                nota: nota
            };
        });
        
        const trabalho = {
            nome: nome,
            dtAplic: { dia: dia, mes: mes, ano: ano },
            valor: valor,
            nIntegrantes: nIntegrantes,
            grupo: grupos
        };
        
        const postResponse = await fetch(`${API_BASE}/turmas/${turmaAtualIndex}/avaliacoes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(trabalho)
        });
        
        if (postResponse.ok) {
            alert('Trabalho cadastrado com sucesso!');
            fecharModal('modal-avaliacao');
            verDetalhesTurma(turmaAtualIndex); // Recarregar detalhes
            carregarTurmas(); // Atualizar lista
        } else {
            alert('Erro ao cadastrar trabalho');
        }
    } catch (error) {
        console.error('Erro ao cadastrar trabalho:', error);
        alert('Erro ao cadastrar trabalho');
    }
}

// Fechar modal ao clicar fora
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

// Carregar dados iniciais
window.onload = function() {
    carregarEstatisticas();
};

