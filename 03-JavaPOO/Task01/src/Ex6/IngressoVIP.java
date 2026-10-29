package Ex6;

public class IngressoVIP extends Ingresso {

    private double valorCamarote;
    private boolean temOpenBar;

    private static final double VALOR_OPEN_BAR = 100.0;

    public IngressoVIP(
            String nomeEvento,
            double precoBase,
            double valorCamarote,
            boolean temOpenBar) {

        super(nomeEvento, precoBase);
        this.valorCamarote = valorCamarote;
        this.temOpenBar = temOpenBar;
    }

    public double getValorCamarote() {
        return valorCamarote;
    }

    public boolean isTemOpenBar() {
        return temOpenBar;
    }

    @Override
    public double calcularPrecoFinal() {
        double precoFinal = getPrecoBase() + valorCamarote;

        if (temOpenBar) {
            precoFinal += VALOR_OPEN_BAR;
        }

        return precoFinal;
    }
}

