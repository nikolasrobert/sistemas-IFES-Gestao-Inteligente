package com.escola.model;

import java.util.ArrayList;
import java.util.List;

public class Turma {
    private String nome;
    private int ano;
    private int sem;
    private Professor prof;
    private Aluno[] alunos;
    private Avaliacao[] avs;

    public Turma() {}

    public Turma(String nome, int ano, int sem, Professor prof, Aluno[] alunos, Avaliacao[] avs) {
        this.nome = nome;
        this.ano = ano;
        this.sem = sem;
        this.prof = prof;
        this.alunos = alunos;
        this.avs = avs;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public int getAno() {
        return ano;
    }

    public void setAno(int ano) {
        this.ano = ano;
    }

    public int getSem() {
        return sem;
    }

    public void setSem(int sem) {
        this.sem = sem;
    }

    public Professor getProf() {
        return prof;
    }

    public void setProf(Professor prof) {
        this.prof = prof;
    }

    public Aluno[] getAlunos() {
        return alunos;
    }

    public void setAlunos(Aluno[] alunos) {
        this.alunos = alunos;
    }

    public Avaliacao[] getAvs() {
        return avs;
    }

    public void setAvs(Avaliacao[] avs) {
        this.avs = avs;
    }

    // Método para calcular médias e retornar estrutura de dados
    public List<MediaAluno> calcularMedias() {
        List<MediaAluno> medias = new ArrayList<>();
        if (alunos == null || avs == null) return medias;
        
        for (Aluno aluno : alunos) {
            MediaAluno mediaAluno = new MediaAluno();
            mediaAluno.setAluno(aluno);
            
            List<NotaAvaliacao> notas = new ArrayList<>();
            double soma = 0;
            
            for (Avaliacao av : avs) {
                double nota = av.nota(aluno.getCpf());
                notas.add(new NotaAvaliacao(av.getNome(), nota));
                soma += nota;
            }
            
            if (soma > 100) soma = 100;
            mediaAluno.setNotas(notas);
            mediaAluno.setTotal(soma);
            medias.add(mediaAluno);
        }
        return medias;
    }

    public double mediaTurma() {
        List<MediaAluno> medias = calcularMedias();
        if (medias.isEmpty() || alunos == null || alunos.length == 0) return 0;
        double soma = 0;
        for (MediaAluno m : medias) {
            soma += m.getTotal();
        }
        return soma / medias.size();
    }

    // Classes internas para resposta JSON
    public static class MediaAluno {
        private Aluno aluno;
        private List<NotaAvaliacao> notas;
        private double total;

        public Aluno getAluno() {
            return aluno;
        }

        public void setAluno(Aluno aluno) {
            this.aluno = aluno;
        }

        public List<NotaAvaliacao> getNotas() {
            return notas;
        }

        public void setNotas(List<NotaAvaliacao> notas) {
            this.notas = notas;
        }

        public double getTotal() {
            return total;
        }

        public void setTotal(double total) {
            this.total = total;
        }
    }

    public static class NotaAvaliacao {
        private String avaliacao;
        private double nota;

        public NotaAvaliacao() {}

        public NotaAvaliacao(String avaliacao, double nota) {
            this.avaliacao = avaliacao;
            this.nota = nota;
        }

        public String getAvaliacao() {
            return avaliacao;
        }

        public void setAvaliacao(String avaliacao) {
            this.avaliacao = avaliacao;
        }

        public double getNota() {
            return nota;
        }

        public void setNota(double nota) {
            this.nota = nota;
        }
    }
}

