package Ex5;

public class Casa extends Imovel {

    private double tamanhoQuintal;
    private boolean possuiPiscina;

    private static final double TAXA_PISCINA = 300.0;

    public Casa(
            String endereco,
            double areaTotal,
            double valorBaseAluguel,
            double tamanhoQuintal,
            boolean possuiPiscina) {

        super(endereco, areaTotal, valorBaseAluguel);
        this.tamanhoQuintal = tamanhoQuintal;
        this.possuiPiscina = possuiPiscina;
    }

    public double getTamanhoQuintal() {
        return tamanhoQuintal;
    }

    public boolean isPossuiPiscina() {
        return possuiPiscina;
    }

    @Override
    public double calcularValorTotalLocacao() {
        if (possuiPiscina) {
            return getValorBaseAluguel() + TAXA_PISCINA;
        }

        return getValorBaseAluguel();
    }
}
