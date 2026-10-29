package Ex3;

public class Guerreiro extends Personagem{

    private int armaduraGuerreiro;

    public Guerreiro(String nome, double vida, int nivel, int armaduraGuerreiro) {
        super(nome, vida, nivel);
        this.armaduraGuerreiro = armaduraGuerreiro;
    }

    public int getArmaduraGuerreiro(){

        return armaduraGuerreiro;
    }

    @Override

    public void receberDano(int dano) {
        int danoEfetivo = Math.max(0, dano - armaduraGuerreiro);

        super.receberDano(danoEfetivo);
    }
}
