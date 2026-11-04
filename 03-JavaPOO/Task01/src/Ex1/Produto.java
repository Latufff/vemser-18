package Ex1;

public class Produto {

    private String nome;
    private double precoBase;

    public Produto(String nome, double precoBase) {
        this.nome = nome;
        this.precoBase = precoBase;
    }

    public String getNome() {

        return nome;
    }

    public double getPrecoBase() {

        return precoBase;
    }

    public double calcularPrecoFinal() {

        return precoBase;
    }

    public void exibirDados() {
        System.out.println("Produto: " + nome);
        System.out.printf("Preço base: R$ %.2f%n", precoBase);
        System.out.printf("Preço final: R$ %.2f%n", calcularPrecoFinal());
    }

}
