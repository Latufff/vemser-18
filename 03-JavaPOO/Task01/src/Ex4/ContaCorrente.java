package Ex4;

public class ContaCorrente extends ContaBancaria {

    private double chequeEspecial;

    public ContaCorrente(
            String titular,
            int numeroConta,
            double saldoInicial,
            double chequeEspecial) {

        super(titular, numeroConta, saldoInicial);
        this.chequeEspecial = Math.max(0.0, chequeEspecial);
    }

    public double getChequeEspecial() {
        return chequeEspecial;
    }

    @Override
    public void sacar(double valor) {
        sacarAte(valor, -chequeEspecial);
    }
}
