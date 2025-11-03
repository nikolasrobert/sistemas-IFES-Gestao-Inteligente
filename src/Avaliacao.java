public abstract class Avaliacao {
    protected String nome;
    protected Data dtAplic;
    protected double valor;

    public abstract double nota(String cpf);
}
