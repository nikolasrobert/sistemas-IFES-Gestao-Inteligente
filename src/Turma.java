public class Turma {
    private String nome;
    private int ano;
    private int sem;
    private Professor prof;
    private Aluno[] alunos;
    private Avaliacao[] avs;

    public Turma(String nome, int ano, int sem, Professor prof, Aluno[] alunos, Avaliacao[] avs) {
        this.nome = nome;
        this.ano = ano;
        this.sem = sem;
        this.prof = prof;
        this.alunos = alunos;
        this.avs = avs;
    }

    public void medias() {
        System.out.println("Médias da Turma " + nome + " (" + ano + "/" + sem + "):");
        double somaTurma = 0;

        for (Aluno aluno : alunos) {
            double soma = 0;
            System.out.print(aluno.toString() + ": ");
            for (Avaliacao av : avs) {
                double nota = av.nota(aluno.cpf);
                System.out.print(nota + " ");
                soma += nota;
            }
            if (soma > 100) soma = 100;
            System.out.println("= " + soma);
            somaTurma += soma;
        }

        double mediaTurma = somaTurma / alunos.length;
        System.out.println("Média da turma: " + mediaTurma);
    }
}

