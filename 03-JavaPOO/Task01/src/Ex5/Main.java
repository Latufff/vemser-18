package Ex5;

import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner scanner = new Scanner(System.in);

        Imovel[] portfolio = new Imovel[2];

        for (int i = 0; i < portfolio.length; i++) {

            System.out.println("\n=== Cadastro do imóvel " + (i + 1) + " ===");
            System.out.println("1 - Apartamento");
            System.out.println("2 - Casa");
            System.out.print("Escolha o tipo: ");

            int tipo = scanner.nextInt();
            scanner.nextLine();

            System.out.print("Endereço: ");
            String endereco = scanner.nextLine();

            System.out.print("Área total (m²): ");
            double areaTotal = scanner.nextDouble();

            System.out.print("Valor base do aluguel: R$ ");
            double valorBaseAluguel = scanner.nextDouble();

            if (tipo == 1) {

                System.out.print("Número do andar: ");
                int numeroAndar = scanner.nextInt();

                System.out.print("Valor do condomínio: R$ ");
                double valorCondominio = scanner.nextDouble();

                portfolio[i] = new Apartamento(
                        endereco,
                        areaTotal,
                        valorBaseAluguel,
                        numeroAndar,
                        valorCondominio
                );

            } else if (tipo == 2) {

                System.out.print("Tamanho do quintal (m²): ");
                double tamanhoQuintal = scanner.nextDouble();

                System.out.print("Possui piscina? (true/false): ");
                boolean possuiPiscina = scanner.nextBoolean();

                portfolio[i] = new Casa(
                        endereco,
                        areaTotal,
                        valorBaseAluguel,
                        tamanhoQuintal,
                        possuiPiscina
                );

            } else {
                System.out.println("Tipo inválido. Cadastre novamente.");

                i--;
            }

            scanner.nextLine();
        }

        System.out.println("\n===== PORTFÓLIO IMOBILIÁRIO =====");

        for (int i = 0; i < portfolio.length; i++) {

            Imovel imovel = portfolio[i];

            System.out.println("\nImóvel " + (i + 1));
            System.out.println("Endereço: " + imovel.getEndereco());
            System.out.println("Área total: " + imovel.getAreaTotal() + " m²");

            System.out.printf(
                    "Valor total da locação: R$ %.2f%n",
                    imovel.calcularValorTotalLocacao()
            );
        }

        scanner.close();
    }
}
