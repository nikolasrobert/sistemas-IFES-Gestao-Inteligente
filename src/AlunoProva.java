public class AlunoProva {
    private Aluno aluno;
    private double[] notas;

    public AlunoProva(Aluno aluno, double[] notas) {
        this.aluno = aluno;
        this.notas = notas;
    }

    public double notaTotal() {
        double soma = 0;
        for (double nota : notas) {
            soma += nota;
        }
        return soma;
    }

    public Aluno getAluno() {
        return aluno;
    }
}
