public class Prova extends Avaliacao {
    private int nQuestoes;
    private AlunoProva[] notas;

    public Prova(String nome, Data dtAplic, double valor, int nQuestoes, AlunoProva[] notas) {
        this.nome = nome;
        this.dtAplic = dtAplic;
        this.valor = valor;
        this.nQuestoes = nQuestoes;
        this.notas = notas;
    };

    public double nota(String cpf) {
        for (AlunoProva aluno : notas) {
            if (aluno.getAluno().cpf.equals(cpf)) {
                return aluno.notaTotal();
            }
        }
        return 0;
    }
}
