using mini_projet_ds;

class Test
{
    public static void Main(string[]args)
    {
        // test class Rationel
        Rational R1 = new Rational(10, 15);
        R1.Afficher();
        Rational R2 = new Rational(45, 60);
        Rational R = R1 + R2;
        Rational R3 = R1 * R2;
        R.Afficher();
        R3.Afficher();
        Console.WriteLine(R2.Conversion());
        bool res = R1 < R2;
        Console.WriteLine(res);
        double[,] s = new double[3, 3];
        Console.WriteLine(s);

        // test class Simplexe
        double[] obj = { 5, 6 };
        double[,] sim =
        {
            {2,4 },
            {1,1 },
            {3,1 }
        };
        double[] res_droit = { 100, 65, 88 };
        Simplexe simplexe = new Simplexe(sim, obj, res_droit);
        simplexe.solution();
        simplexe.AfficherTab();
    }
}