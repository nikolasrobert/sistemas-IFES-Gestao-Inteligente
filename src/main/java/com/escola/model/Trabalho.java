package com.escola.model;

public class Trabalho extends Avaliacao {
    private int nIntegrantes;
    private GrupoTrabalho[] grupo;

    public Trabalho() {
        super();
    }

    public Trabalho(String nome, Data dtAplic, double valor, int nIntegrantes, GrupoTrabalho[] grupo) {
        this.nome = nome;
        this.dtAplic = dtAplic;
        this.valor = valor;
        this.nIntegrantes = nIntegrantes;
        this.grupo = grupo;
    }

    @Override
    public double nota(String cpf) {
        for (GrupoTrabalho gt : grupo) {
            if (gt.alunoNoGrupo(cpf)) {
                return gt.getNota();
            }
        }
        return 0;
    }

    public int getNIntegrantes() {
        return nIntegrantes;
    }

    public void setNIntegrantes(int nIntegrantes) {
        this.nIntegrantes = nIntegrantes;
    }

    public GrupoTrabalho[] getGrupo() {
        return grupo;
    }

    public void setGrupo(GrupoTrabalho[] grupo) {
        this.grupo = grupo;
    }
}

