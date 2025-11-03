public class Trabalho extends Avaliacao {
    private int nIntegrantes;
    private GrupoTrabalho[] grupo;

    public Trabalho(String nome, Data dtAplic, double valor, int nIntegrantes, GrupoTrabalho[] grupo) {
        this.nome = nome;
        this.dtAplic = dtAplic;
        this.valor = valor;
        this.nIntegrantes = nIntegrantes;
        this.grupo = grupo;
    }

      public double nota(String cpf) {
        for (GrupoTrabalho gt : grupo) {
            if (gt.alunoNoGrupo(cpf)) {
                return gt.getNota();
            }
        }
        return 0;
    }
}
