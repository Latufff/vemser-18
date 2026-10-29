package Ex1;

public class ProdutoDigital extends Produto {

    private double tamanhoArquivoMb;

    public ProdutoDigital(String nome, double precoBase, double tamanhoArquivoMb) {
        super(nome, precoBase);
        this.tamanhoArquivoMb = tamanhoArquivoMb;
    }

    public double getTamanhoArquivoMb() {

        return tamanhoArquivoMb;
    }

    @Override
    public double calcularPrecoFinal() {

        return getPrecoBase() + (tamanhoArquivoMb * 0.10);
    }
}
