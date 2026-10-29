package Ex2;

public class Carro extends Veiculo{

    private int quantidadeDePortas;
    private boolean temArCondicionado;

    public Carro(String marcaVeiculo, String modeloVeiculo, int anoFabricacaoVeiculo, double precoBase
            , int quantidadeDePortas, boolean temArCondicionado) {
        super(marcaVeiculo, modeloVeiculo, anoFabricacaoVeiculo, precoBase);
        this.quantidadeDePortas = quantidadeDePortas;
        this.temArCondicionado = temArCondicionado;
    }

    public int getQuantidadeDePortas(){

        return quantidadeDePortas;
    }

    public boolean isTemArCondicionado(){

        return temArCondicionado;
    }

    @Override

    public double calcularImposto(){

        return getPrecoBase() * 0.05;
    }
}
