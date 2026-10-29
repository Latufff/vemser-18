package Ex2;

import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner scanner = new Scanner(System.in);

        Veiculo[] frota = new Veiculo[2];


        for (int i = 0; i < frota.length; i++) {

            System.out.println("\n=== CADASTRO DE VEÍCULO ===");
            System.out.println("1 - Carro");
            System.out.println("2 - Caminhão");
            System.out.print("Escolha o tipo: ");

            int tipo = scanner.nextInt();
            scanner.nextLine();

            System.out.print("Marca: ");
            String marca = scanner.nextLine();

            System.out.print("Modelo: ");
            String modelo = scanner.nextLine();

            System.out.print("Ano de fabricação: ");
            int ano = scanner.nextInt();

            System.out.print("Preço base: ");
            double preco = scanner.nextDouble();

            if (tipo == 1) {

                System.out.print("Quantidade de portas: ");
                int portas = scanner.nextInt();

                System.out.print("Tem ar-condicionado? (true/false): ");
                boolean ar = scanner.nextBoolean();

                frota[i] = new Carro(
                        marca, modelo, ano, preco, portas, ar
                );

            } else if (tipo == 2) {

                System.out.print("Capacidade de carga em toneladas: ");
                double capacidade = scanner.nextDouble();

                System.out.print("Quantidade de eixos: ");
                int eixos = scanner.nextInt();

                frota[i] = new Caminhao(
                        marca, modelo, ano, preco, capacidade, eixos
                );

            } else {

                System.out.println("Tipo inválido. Tente novamente.");
                i--;
            }

            scanner.nextLine();
        }


        System.out.println("\n=== RELATÓRIO DA FROTA ===");

        for (int i = 0; i < frota.length; i++) {

            Veiculo veiculo = frota[i];

            System.out.println("\nMarca: " + veiculo.getMarcaVeiculo());
            System.out.println("Modelo: " + veiculo.getModeloVeiculo());
            System.out.println("Ano: " + veiculo.getAnoFabricacaoVeiculo());

            System.out.printf("Preço base: R$ %.2f%n",
                    veiculo.getPrecoBase());

            System.out.printf("Imposto: R$ %.2f%n",
                    veiculo.calcularImposto());

            System.out.println("--------------------------");
        }

        scanner.close();
    }
}

