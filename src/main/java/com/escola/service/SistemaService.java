package com.escola.service;

import com.escola.model.*;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class SistemaService {
    private List<Professor> profs = new ArrayList<>();
    private List<Aluno> alunos = new ArrayList<>();
    private List<Turma> turmas = new ArrayList<>();

    // Professores
    public void novoProf(Professor p) {
        profs.add(p);
    }

    public List<Professor> getProfs() {
        return profs;
    }

    public Professor encontrarProf(String cpf) {
        return profs.stream()
                .filter(p -> p.getCpf().equals(cpf))
                .findFirst()
                .orElse(null);
    }

    // Alunos
    public void novoAluno(Aluno a) {
        alunos.add(a);
    }

    public List<Aluno> getAlunos() {
        return alunos;
    }

    public Aluno encontrarAluno(String mat) {
        return alunos.stream()
                .filter(a -> a.getMat().equals(mat))
                .findFirst()
                .orElse(null);
    }

    // Turmas
    public void novaTurma(Turma t) {
        turmas.add(t);
    }

    public List<Turma> getTurmas() {
        return turmas;
    }

    public Turma getTurma(int index) {
        if (index >= 0 && index < turmas.size()) {
            return turmas.get(index);
        }
        return null;
    }

    // Estatísticas
    public int totalProfessores() {
        return profs.size();
    }

    public int totalAlunos() {
        return alunos.size();
    }

    public int totalTurmas() {
        return turmas.size();
    }

    public double mediaGeral() {
        if (turmas.isEmpty()) return 0;
        double soma = 0;
        for (Turma t : turmas) {
            soma += t.mediaTurma();
        }
        return soma / turmas.size();
    }
}

