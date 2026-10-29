package Ex3;

import java.util.Random;

public class Arqueiro extends Personagem{

    private double chanceCritico;

    public Arqueiro(String nome, double vida, int nivel, double chanceCritico) {
        super(nome, vida, nivel);
        this.chanceCritico = chanceCritico;
    }

    public double getChanceCritico(){

        return chanceCritico;
    }

    @Override
    public void atacar(Personagem alvo) {
        int dano = 10 + getNivel();

        Random random = new Random();
        double sorteio = random.nextDouble() * 100;

        if (sorteio < chanceCritico) {
            dano *= 2;
            System.out.println("ACERTO CRÍTICO!");
        }

        alvo.receberDano(dano);

        System.out.println(
                getNome() + " atacou " + alvo.getNome() + " e causou " + dano + " de dano!"
        );
    }
}
