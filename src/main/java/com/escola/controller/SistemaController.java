package com.escola.controller;

import com.escola.model.*;
import com.escola.service.SistemaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import com.escola.model.Data;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class SistemaController {

    @Autowired
    private SistemaService sistemaService;

    // Professores
    @GetMapping("/professores")
    public List<Professor> listarProfessores() {
        return sistemaService.getProfs();
    }

    @PostMapping("/professores")
    public ResponseEntity<Map<String, Object>> cadastrarProfessor(@RequestBody Professor professor) {
        sistemaService.novoProf(professor);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Professor cadastrado com sucesso!");
        return ResponseEntity.ok(response);
    }

    // Alunos
    @GetMapping("/alunos")
    public List<Aluno> listarAlunos() {
        return sistemaService.getAlunos();
    }

    @PostMapping("/alunos")
    public ResponseEntity<Map<String, Object>> cadastrarAluno(@RequestBody Aluno aluno) {
        sistemaService.novoAluno(aluno);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Aluno cadastrado com sucesso!");
        return ResponseEntity.ok(response);
    }

    // Turmas
    @GetMapping("/turmas")
    public List<Turma> listarTurmas() {
        return sistemaService.getTurmas();
    }

    @GetMapping("/turmas/{id}")
    public ResponseEntity<Map<String, Object>> getTurma(@PathVariable int id) {
        Turma turma = sistemaService.getTurma(id);
        if (turma == null) {
            return ResponseEntity.notFound().build();
        }
        
        Map<String, Object> response = new HashMap<>();
        response.put("turma", turma);
        response.put("medias", turma.calcularMedias());
        response.put("mediaTurma", turma.mediaTurma());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/turmas")
    public ResponseEntity<Map<String, Object>> cadastrarTurma(@RequestBody Turma turma) {
        sistemaService.novaTurma(turma);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Turma cadastrada com sucesso!");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/turmas/{id}/avaliacoes")
    public ResponseEntity<Map<String, Object>> adicionarAvaliacao(
            @PathVariable int id, 
            @RequestBody Map<String, Object> dados) {
        Turma turma = sistemaService.getTurma(id);
        if (turma == null) {
            return ResponseEntity.notFound().build();
        }
        
        Avaliacao avaliacao;
        
        // Verificar se é Prova ou Trabalho baseado nos campos presentes
        if (dados.containsKey("nQuestoes")) {
            // É uma Prova
            Prova prova = new Prova();
            prova.setNome((String) dados.get("nome"));
            
            Map<String, Object> dtAplic = (Map<String, Object>) dados.get("dtAplic");
            Data data = new Data(
                ((Number) dtAplic.get("dia")).intValue(),
                ((Number) dtAplic.get("mes")).intValue(),
                ((Number) dtAplic.get("ano")).intValue()
            );
            prova.setDtAplic(data);
            prova.setValor(((Number) dados.get("valor")).doubleValue());
            prova.setNQuestoes(((Number) dados.get("nQuestoes")).intValue());
            
            // Converter notas
            List<Map<String, Object>> notasData = (List<Map<String, Object>>) dados.get("notas");
            AlunoProva[] alunoProvas = new AlunoProva[notasData.size()];
            for (int i = 0; i < notasData.size(); i++) {
                Map<String, Object> notaData = notasData.get(i);
                Map<String, Object> alunoData = (Map<String, Object>) notaData.get("aluno");
                Aluno aluno = sistemaService.encontrarAluno((String) alunoData.get("mat"));
                if (aluno == null) {
                    aluno = new Aluno((String) alunoData.get("nome"), 
                                     (String) alunoData.get("cpf"), 
                                     (String) alunoData.get("mat"));
                }
                
                List<Number> notasList = (List<Number>) notaData.get("notas");
                double[] notas = new double[notasList.size()];
                for (int j = 0; j < notasList.size(); j++) {
                    notas[j] = notasList.get(j).doubleValue();
                }
                alunoProvas[i] = new AlunoProva(aluno, notas);
            }
            prova.setNotas(alunoProvas);
            avaliacao = prova;
        } else {
            // É um Trabalho
            Trabalho trabalho = new Trabalho();
            trabalho.setNome((String) dados.get("nome"));
            
            Map<String, Object> dtAplic = (Map<String, Object>) dados.get("dtAplic");
            Data data = new Data(
                ((Number) dtAplic.get("dia")).intValue(),
                ((Number) dtAplic.get("mes")).intValue(),
                ((Number) dtAplic.get("ano")).intValue()
            );
            trabalho.setDtAplic(data);
            trabalho.setValor(((Number) dados.get("valor")).doubleValue());
            trabalho.setNIntegrantes(((Number) dados.get("nIntegrantes")).intValue());
            
            // Converter grupos
            List<Map<String, Object>> gruposData = (List<Map<String, Object>>) dados.get("grupo");
            GrupoTrabalho[] grupos = new GrupoTrabalho[gruposData.size()];
            for (int i = 0; i < gruposData.size(); i++) {
                Map<String, Object> grupoData = gruposData.get(i);
                List<Map<String, Object>> alunosData = (List<Map<String, Object>>) grupoData.get("alunos");
                Aluno[] alunosGrupo = new Aluno[alunosData.size()];
                for (int j = 0; j < alunosData.size(); j++) {
                    Map<String, Object> alunoData = alunosData.get(j);
                    Aluno aluno = sistemaService.encontrarAluno((String) alunoData.get("mat"));
                    if (aluno == null) {
                        aluno = new Aluno((String) alunoData.get("nome"), 
                                         (String) alunoData.get("cpf"), 
                                         (String) alunoData.get("mat"));
                    }
                    alunosGrupo[j] = aluno;
                }
                double nota = ((Number) grupoData.get("nota")).doubleValue();
                grupos[i] = new GrupoTrabalho(alunosGrupo, nota);
            }
            trabalho.setGrupo(grupos);
            avaliacao = trabalho;
        }
        
        // Adicionar avaliação à turma
        Avaliacao[] avsAtuais = turma.getAvs();
        Avaliacao[] novasAvs;
        
        if (avsAtuais == null || avsAtuais.length == 0) {
            novasAvs = new Avaliacao[]{avaliacao};
        } else {
            novasAvs = new Avaliacao[avsAtuais.length + 1];
            System.arraycopy(avsAtuais, 0, novasAvs, 0, avsAtuais.length);
            novasAvs[avsAtuais.length] = avaliacao;
        }
        
        turma.setAvs(novasAvs);
        
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Avaliação adicionada com sucesso!");
        return ResponseEntity.ok(response);
    }

    // Estatísticas
    @GetMapping("/estatisticas")
    public Map<String, Object> getEstatisticas() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalProfessores", sistemaService.totalProfessores());
        stats.put("totalAlunos", sistemaService.totalAlunos());
        stats.put("totalTurmas", sistemaService.totalTurmas());
        stats.put("mediaGeral", sistemaService.mediaGeral());
        return stats;
    }
}

