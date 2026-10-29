package Ex4;

public class ContaPoupanca extends ContaBancaria {

    public ContaPoupanca(String titular, int numeroConta, double saldoInicial) {
        super(titular, numeroConta, saldoInicial);
    }

    @Override
    public void sacar(double valor) {
        super.sacar(valor);
    }

    public void renderRendimento(double taxa) {
        if (taxa > 0 && getSaldo() > 0) {
            double rendimento = getSaldo() * taxa;
            depositar(rendimento);

            System.out.printf(
                    "Rendimento de R$ %.2f aplicado com sucesso!%n",
                    rendimento
            );
        } else {
            System.out.println("Taxa ou saldo inválido para rendimento.");
        }
    }
}
