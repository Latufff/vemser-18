package Ex2;

public class Caminhao extends Veiculo{
    private double capacidadeDeCarga;
    private int quantidadeDeEixos;

    public Caminhao(String marcaVeiculo, String modeloVeiculo, int anoFabricacaoVeiculo, double precoBase
            , double capacidadeDeCarga, int quantidadeDeEixos) {
        super(marcaVeiculo, modeloVeiculo, anoFabricacaoVeiculo, precoBase);
        this.capacidadeDeCarga = capacidadeDeCarga;
        this.quantidadeDeEixos = quantidadeDeEixos;
    }

    public double getCapacidadeDeCarga() {

        return capacidadeDeCarga;
    }

    public int getQuantidadeDeEixos() {

        return quantidadeDeEixos;
    }

    @Override

    public double calcularImposto(){

        if (quantidadeDeEixos >= 5 && capacidadeDeCarga >= 40){
            return getPrecoBase() * 0.1;
        }else {
            return getPrecoBase() * 0.07;
        }
    }

    @Override
    public void exibirDados() {
        super.exibirDados();

        System.out.println("Capacidade de carga: " + capacidadeDeCarga + " toneladas");
        System.out.println("Quantidade de eixos: " + quantidadeDeEixos);
    }
}
