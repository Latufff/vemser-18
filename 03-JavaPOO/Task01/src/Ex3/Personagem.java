package Ex3;

public class Personagem {

    private String nome;
    private double vida;
    private int nivel;

    public Personagem(String nome, double vida, int nivel) {
        this.nome = nome;
        this.vida = vida;
        this.nivel = nivel;

    }

    public String getNome(){

        return nome;
    }

    public double getVida(){

        return vida;
    }

    public int getNivel(){

        return nivel;
    }


    public void receberDano(int dano) {
        if (dano > 0) {
            vida = Math.max(0, vida - dano);
        }
    }

    public void atacar(Personagem alvo) {
        int dano = 10 + nivel;

        alvo.receberDano(dano);
        System.out.println(nome + " causou " + dano + " de dano em " + alvo.getNome());
    }
}
