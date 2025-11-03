package com.escola.model;

public class Data {
    private int dia;
    private int mes;
    private int ano;

    public Data() {}

    public Data(int dia, int mes, int ano) {
        this.dia = dia;
        this.mes = mes;
        this.ano = ano;
    }

    public int getDia() {
        return dia;
    }

    public void setDia(int dia) {
        this.dia = dia;
    }

    public int getMes() {
        return mes;
    }

    public void setMes(int mes) {
        this.mes = mes;
    }

    public int getAno() {
        return ano;
    }

    public void setAno(int ano) {
        this.ano = ano;
    }

    public boolean posterior(Data d2) {
        if (ano > d2.ano) {
            return true;
        }
        if (ano == d2.ano && mes > d2.mes) {
            return true;
        }
        if (ano == d2.ano && mes == d2.mes && dia > d2.dia) {
            return true;
        }
        return false;
    }

    @Override
    public String toString() {
        return dia + "/" + mes + "/" + ano;
    }
}

