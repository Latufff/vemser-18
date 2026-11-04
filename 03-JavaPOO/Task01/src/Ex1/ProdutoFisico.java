package Ex1;

public class ProdutoFisico extends Produto {

    private double peso;
    private double taxaFrete;

    public ProdutoFisico(String nome, double precoBase, double peso, double taxaFrete) {
        super(nome, precoBase);
        this.peso = peso;
        this.taxaFrete = taxaFrete;
    }

    public double getPeso() {
        return peso;
    }

    public double getTaxaFrete() {

        return taxaFrete;
    }

    @Override
    public double calcularPrecoFinal() {

        return getPrecoBase() + (peso * taxaFrete);
    }

    @Override
    public void exibirDados() {
        super.exibirDados();
        System.out.println("Peso: " + peso + " kg");
        System.out.printf("Taxa de frete por kg: R$ %.2f%n", taxaFrete);
    }
}

