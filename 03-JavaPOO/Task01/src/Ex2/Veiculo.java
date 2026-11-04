package Ex2;

public class Veiculo {
    private String marcaVeiculo;
    private String modeloVeiculo;
    private int anoFabricacaoVeiculo;
    private double precoBase;

    public Veiculo(String marcaVeiculo, String modeloVeiculo, int anoFabricacaoVeiculo, double precoBase){
        this.marcaVeiculo = marcaVeiculo;
        this.modeloVeiculo = modeloVeiculo;
        this.anoFabricacaoVeiculo = anoFabricacaoVeiculo;
        this.precoBase = precoBase;
    }

    public String getMarcaVeiculo() {

        return marcaVeiculo;
    }

    public String getModeloVeiculo() {

        return modeloVeiculo;
    }

    public int getAnoFabricacaoVeiculo() {

        return anoFabricacaoVeiculo;
    }

    public double getPrecoBase() {

        return  precoBase;
    }

    public double calcularImposto(){

        return precoBase;
    }

    public void exibirDados() {
        System.out.println("Marca: " + marcaVeiculo);
        System.out.println("Modelo: " + modeloVeiculo);
        System.out.println("Ano: " + anoFabricacaoVeiculo);

        System.out.printf("Preço base: R$ %.2f%n", precoBase);
        System.out.printf("Imposto: R$ %.2f%n", calcularImposto());

    }
}
