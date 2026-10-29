package Ex6;

import java.util.ArrayList;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner scanner = new Scanner(System.in);

        ArrayList<Ingresso> ingressos = new ArrayList<>();

        String continuar = "s";

        while (continuar.equalsIgnoreCase("s")) {

            System.out.println("\n=== CADASTRO DE INGRESSO ===");
            System.out.println("1 - Ingresso VIP");
            System.out.println("2 - Meia-entrada");
            System.out.print("Escolha o tipo: ");

            int tipo = scanner.nextInt();
            scanner.nextLine();

            System.out.print("Nome do evento: ");
            String nomeEvento = scanner.nextLine();

            System.out.print("Preço base: R$ ");
            double precoBase = scanner.nextDouble();
            scanner.nextLine();

            if (tipo == 1) {

                System.out.print("Valor do camarote: R$ ");
                double valorCamarote = scanner.nextDouble();
                scanner.nextLine();

                System.out.print("Tem open bar? (s/n): ");
                String respostaOpenBar = scanner.nextLine();

                boolean temOpenBar =
                        respostaOpenBar.equalsIgnoreCase("s");

                IngressoVIP ingresso = new IngressoVIP(
                        nomeEvento,
                        precoBase,
                        valorCamarote,
                        temOpenBar
                );

                ingressos.add(ingresso);

            } else if (tipo == 2) {

                System.out.print("Documento comprobatório: ");
                String documento = scanner.nextLine();

                System.out.print("Percentual de desconto (ex.: 0.5 para 50%): ");
                double percentualDesconto = scanner.nextDouble();
                scanner.nextLine();

                IngressoMeia ingresso = new IngressoMeia(
                        nomeEvento,
                        precoBase,
                        documento,
                        percentualDesconto
                );

                ingressos.add(ingresso);

            } else {
                System.out.println("Tipo inválido. Ingresso não cadastrado.");
            }

            System.out.print("\nDeseja cadastrar outro ingresso? (s/n): ");
            continuar = scanner.nextLine();
        }

        System.out.println("\n===== RESUMO DOS INGRESSOS =====");

        for (Ingresso ingresso : ingressos) {

            System.out.println("\nEvento: " + ingresso.getNomeEvento());
            System.out.printf(
                    "Preço base: R$ %.2f%n",
                    ingresso.getPrecoBase()
            );

            System.out.printf(
                    "Preço final: R$ %.2f%n",
                    ingresso.calcularPrecoFinal()
            );

            if (ingresso instanceof IngressoVIP) {
                System.out.println("Tipo: VIP");
            } else if (ingresso instanceof IngressoMeia) {
                System.out.println("Tipo: Meia-entrada");
            }
        }

        System.out.println("\nTotal de ingressos cadastrados: " + ingressos.size());

        scanner.close();
    }
}
