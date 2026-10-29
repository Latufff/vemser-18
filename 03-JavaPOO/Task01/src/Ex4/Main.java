
package Ex4;

public class Main {

    public static void main(String[] args) {

        ContaCorrente corrente =
                new ContaCorrente("Lucas", 101, 100.0, 500.0);

        ContaPoupanca poupanca =
                new ContaPoupanca("Lucas", 202, 1000.0);

        System.out.println("===== CONTA CORRENTE =====");

        System.out.println("Titular: " + corrente.getTitular());
        System.out.println("Conta: " + corrente.getNumeroConta());

        corrente.sacar(300.0);

        System.out.printf(
                "Saldo atual: R$ %.2f%n",
                corrente.getSaldo()
        );

        corrente.sacar(400.0);

        System.out.printf(
                "Saldo após tentativa: R$ %.2f%n",
                corrente.getSaldo()
        );

        System.out.println("\n===== CONTA POUPANÇA =====");

        System.out.println("Titular: " + poupanca.getTitular());
        System.out.println("Conta: " + poupanca.getNumeroConta());

        poupanca.sacar(1200.0);

        poupanca.depositar(200.0);
        poupanca.renderRendimento(0.05);

        System.out.printf(
                "Saldo final: R$ %.2f%n",
                poupanca.getSaldo()
        );
    }
}
