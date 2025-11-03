package com.escola.model;

public class Prova extends Avaliacao {
    private int nQuestoes;
    private AlunoProva[] notas;

    public Prova() {
        super();
    }

    public Prova(String nome, Data dtAplic, double valor, int nQuestoes, AlunoProva[] notas) {
        this.nome = nome;
        this.dtAplic = dtAplic;
        this.valor = valor;
        this.nQuestoes = nQuestoes;
        this.notas = notas;
    }

    @Override
    public double nota(String cpf) {
        for (AlunoProva aluno : notas) {
            if (aluno.getAluno().getCpf().equals(cpf)) {
                return aluno.notaTotal();
            }
        }
        return 0;
    }

    public int getNQuestoes() {
        return nQuestoes;
    }

    public void setNQuestoes(int nQuestoes) {
        this.nQuestoes = nQuestoes;
    }

    public AlunoProva[] getNotas() {
        return notas;
    }

    public void setNotas(AlunoProva[] notas) {
        this.notas = notas;
    }
}

