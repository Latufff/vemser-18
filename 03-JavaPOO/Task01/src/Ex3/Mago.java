package Ex3;

public class Mago extends Personagem{

    private int mana;

    public Mago(String nome, double vida, int nivel, int mana) {
        super(nome, vida, nivel);
        this.mana = mana;
    }

    public int getMana(){
        return mana;
    }

    public void ataqueEspecial(Personagem alvo){
        if (mana >= 10) {
            int dano = 20 + getNivel();

            alvo.receberDano(dano);
            mana -= 10;

            System.out.println(
                    getNome() + " lançou uma magia em "
                            + alvo.getNome() + " e causou "
                            + dano + " de dano!"
            );

            System.out.println("Mana restante: " + mana);
        } else {
            System.out.println(
                    getNome() + " não tem mana suficiente para lançar a magia!"
            );
        }
    }
}
