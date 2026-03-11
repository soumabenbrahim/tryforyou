using System;

namespace mini_projet_ds
{
    class Simplexe
    {
        public int nbrcontrainte { get; set; }
        public int nbrvariable { get; set; }
        public double [,] simplexe { get; set; }
        private bool maximization;
        public Simplexe(double[,] sim , double[] obj, double[] res_droit , bool max=true)
        {
            maximization = max;
            nbrcontrainte = res_droit.Length;
            nbrvariable = obj.Length;
            int col = nbrcontrainte + nbrvariable + 1;
            int lig = nbrcontrainte + 1;
            simplexe = new double[lig, col];
            for (int j = 0; j < nbrvariable; j++)
            {
                if (maximization)
                {
                    simplexe[0, j] = -obj[j]; //fonction objectif 
                }
                else
                {
                    simplexe[0, j] = obj[j];
                }
            }
            for (int i = 0; i < nbrcontrainte; i++)
            {
                for (int j = 0; j < nbrvariable; j++)
                {
                    simplexe[i+1, j] = sim[i, j];// contrainte
                    simplexe[i + 1, nbrvariable + i] =1;  // variable d'ecart
                    simplexe[i + 1, col - 1] = res_droit[i]; // le resultat à droite
                }
            }
        }
        private int ColPivot()
        {
            int V_entrant = -1;
            double min_valleur = 0;
            for (int i=0; i < simplexe.Length - 1; i++)
            {
                if (simplexe[0, i] < min_valleur)
                {
                    min_valleur = simplexe[0, i];
                    V_entrant = i;
                }
            }
            return V_entrant;
        }
        private int LigPivot(int V_entrant)
        {
            int V_sortant = -1;
            double minrRatio = double.MaxValue;
            for (int i = 1; i < simplexe.GetLength(0); i++)
            {
                if (simplexe[i, V_entrant] > 0)
                {
                    double Ratio = simplexe[i, simplexe.GetLength(1) - 1] / simplexe[i, V_entrant];
                    if (Ratio < minrRatio)
                    {
                        minrRatio = Ratio;
                        V_sortant = i;
                    }
                }
            }
            return V_sortant;
        }
        private void Pivot(int V_sortant,int V_entrant)
        {
            int lig = simplexe.GetLength(0);
            int col = simplexe.GetLength(1);
            double pivot = simplexe[V_sortant, V_entrant];
            for(int i = 0; i < col; i++)
            {
                simplexe[V_sortant, i] /= pivot;
            }
            for(int i = 0; i < lig; i++)
            {
                if(i!=V_sortant && simplexe[i, V_entrant] != 0)
                {
                    double factor = simplexe[i, V_entrant];
                    for(int j = 0; j < col; j++)
                    {
                        simplexe[i, j] -= factor * simplexe[V_sortant, j];
                    }
                }
            }
        }
        public void solution()
        {
            while (true)
            {
                int V_entrant = ColPivot();
                if (V_entrant == -1)
                {
                    break;
                }
                int V_sortant = LigPivot(V_entrant);
                if (V_sortant == -1)
                {
                    throw new Exception("problem non borne");
                }
            }
        }
        public void AfficherTab()
        {
            Console.WriteLine("tableau final:");
            for(int i = 0; i < simplexe.GetLength(0); i++)
            {
                for (int j = 0; j < simplexe.GetLength(1); j++)
                {
                    Console.WriteLine($"{simplexe[i, j]}\t");
                }
            }
        }
    }
}