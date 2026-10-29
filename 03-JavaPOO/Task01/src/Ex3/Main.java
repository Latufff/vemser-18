package Ex3;

public class Main {

    public static void main(String[] args){
        Guerreiro guerreiro = new Guerreiro("Gaguinho", 100, 5, 10);
        Mago mago = new Mago("Patolino", 80, 3, 30);
        Arqueiro arqueiro = new Arqueiro("Perna longa", 90, 5, 20);

        System.out.println("=== RPG: INÍCIO DO COMBATE ===");

        System.out.println("\n--- Mago ataca Guerreiro ---");
        mago.ataqueEspecial(guerreiro);
        System.out.println("Vida do guerreiro: " + guerreiro.getVida());

        System.out.println("\n--- Arqueiro ataca Guerreiro ---");
        arqueiro.atacar(guerreiro);
        System.out.println("Vida do guerreiro: " + guerreiro.getVida());

        System.out.println("\n--- Guerreiro ataca Mago ---");
        guerreiro.atacar(mago);
        System.out.println("Vida do mago: " + mago.getVida());

        System.out.println("\n=== FIM DO COMBATE ===");
    }
}
